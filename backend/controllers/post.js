const Joi = require('joi')

const Post = require("../models/Post")

const fetchAllPosts = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("author", "username profilePicture")
            .populate("comments.author", "username profilePicture")
            .sort({ createdAt: -1 })

        res.status(200).send(posts)
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const fetchSinglePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)
            .populate("author", "username profilePicture")
            .populate("comments.author", "username profilePicture")

        res.status(200).send(post)
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const createPost = async (req, res) => {
    try {
        const postValidationSchema = Joi.object({
            content: Joi.string().required(),
        })

        let validationStatus = postValidationSchema.validate(req.body, { abortEarly: false })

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

        const post = await Post.create({
            content: req.body.content,
            author: req.user._id
        })

        const populatedPost = await post.populate(
            "author",
            "username profilePicture"
        )

        res.status(201).send({
            message: "Post created successfully",
            post: populatedPost
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const updatePost = async (req, res) => {
    try {
        const postValidationSchema = Joi.object({
            content: Joi.string().required(),
        })

        let validationStatus = postValidationSchema.validate(req.body, { abortEarly: false })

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

        if (!post) {
            return res.status(404).send({
                message: "Post not found"
            })
        }

        if (post.author.toString() !== req.user._id) {
            return res.status(403).send({
                message: "You can only update your own post"
            })
        }

        post.content = req.body.content

        const updatedPost = await post.save()

        res.status(200).send({
            message: "Post updated successfully",
            post: updatedPost
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id)

        if (!post) {
            return res.status(404).send({
                message: "Post not found"
            })
        }

        if (post.author.toString() !== req.user._id) {
            return res.status(403).send({
                message: "You can only delete your own post"
            })
        }

        await post.deleteOne()

        res.status(200).send({
            message: "Post deleted successfully"
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const searchPosts = async (req, res) => {
    try {
        let searchTerm = req.query.search || ""

        const posts = await Post.find({
            content: RegExp(searchTerm, "i")
        })
            .populate("author", "username profilePicture")
            .populate("comments.author", "username profilePicture")
            .sort({ createdAt: -1 })

        res.status(200).send(posts)
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

module.exports = { fetchAllPosts, fetchSinglePost, createPost, updatePost, deletePost, searchPosts }