const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const Joi = require('joi')

const User = require("../models/User")

const signup = async (req, res) => {
    try {
        const signupValidationSchema = Joi.object({
            username: Joi.string().required(),
            password: Joi.string().required(),
        })

        let validationStatus = signupValidationSchema.validate(req.body, { abortEarly: false })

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

        const existingUser = await User.findOne({ username: req.body.username })

        if (existingUser) {
            return res.status(400).send({
                message: "Username already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(req.body.password, 10)

        let user = await User.create({
            username: req.body.username,
            password: hashedPassword,
        })

        res.status(201).send({
            message: "User registered successfully",
            user
        })
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const login = async (req, res) => {
    try {
        let user = await User.findOne({ username: req.body.username })

        if (user) {
            user = user.toObject()
            const matchPassword = await bcrypt.compare(req.body.password, user.password)

            if (matchPassword) {
                delete user.password

                const JWT_SECRET_KEY = 'shhhhh'
                let token = jwt.sign(user, JWT_SECRET_KEY)
                user.access_token = token

                return res.status(200).send({
                    message: "Login successful",
                    user
                })
            }
        }
        res.status(401).send({
            message: "Invalid Credentials"
        })
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .select("-password")

        res.status(200).send(user)
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const searchUsers = async (req, res) => {
    try {
        let searchTerm = req.query.search || ""

        const users = await User.find({ username: RegExp(searchTerm, "i") })
            .select("username profilePicture bio")

        res.status(200).send(users)
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id)
            .select("username profilePicture bio")

        res.status(200).send(user)
    }
    catch (err) {
        res.status(500).send({
            message: "Server Error",
            error: err.message
        })
    }
}

module.exports = { signup, login, getUser, searchUsers, getUserById }