const Joi = require('joi')

const Post = require("../models/Post")

const like = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)

        const alreadyLiked = post.likes.some((id) => {
            return id.toString() === req.user._id
        })

        if (alreadyLiked) {
            post.likes = post.likes.filter((id) => {
                return id.toString() !== req.user._id
            })
        } else {
            post.likes.push(req.user._id)
        }

        await post.save()

        res.status(200).send({
            message: alreadyLiked ? "Post Unliked" : "Post liked",
            likes: post.likes.length
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const comment = async (req, res) => {
    try {
        const commentValidationSchema = Joi.object({
            text: Joi.string().required(),
        })

        let validationStatus = commentValidationSchema.validate(req.body, { abortEarly: false })

        if (validationStatus.error) {
            let formattedErrors = validationStatus.error.details.map((el) => {
                return {
                    message: el.message,
                    field: el.path[0]
                }
            })
            return res.status(400).send({
                message: "Bad Request",
                errors: formattedErrors
            })
        }

        const post = await Post.findById(req.params.id)

        post.comments.push({
            text: req.body.text,
            author: req.user._id,
            createdAt: new Date()
        })

        await post.save()

        await post.populate(
            "comments.author",
            "username profilePicture"
        )

        res.status(200).send({
            message: "Comment Added!"
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

module.exports = { like, comment }