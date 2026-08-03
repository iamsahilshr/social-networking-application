const User = require("../models/User")
const Post = require("../models/Post")

const fetchProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select('-password')

        const posts = await Post.find({ author: user._id })
            .populate("author", "username profilePicture")
            .sort({ createdAt: -1 })

        res.status(200).send({
            user,
            posts
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)

        if (req.body.username) {
            user.username = req.body.username
        }

        if (req.body.profilePicture !== undefined) {
            user.profilePicture = req.body.profilePicture
        }

        if (req.body.bio !== undefined) {
            user.bio = req.body.bio
        }

        const updatedUser = await user.save()

        res.status(200).send({
            message: "Profile updated successfully",
            user
        })
    } catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

module.exports = { fetchProfile, updateProfile }