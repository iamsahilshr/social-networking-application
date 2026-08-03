const jwt = require('jsonwebtoken')

const checkAuthentication = (req, res, next) => {
    try {
        const token = req.headers.authorization.replace("Bearer ", "")

        const JWT_SECRET_KEY = 'shhhhh'
        let decoded = jwt.verify(token, JWT_SECRET_KEY)

        let user = decoded
        req.user = user

        next()
    }
    catch (err) {
        res.status(401).send({
            message: "Unauthenticated"
        })
    }
}

module.exports = { checkAuthentication }