const express = require('express')

const { signup, login, getUser, searchUsers, getUserById } = require('../controllers/user')
const { checkAuthentication } = require('../middleware/checkAuthentication')

const router = express.Router()

router.post('/signup', signup)
router.post('/login', login)
router.get('/get-user', checkAuthentication, getUser)
router.get('/search', searchUsers)
router.get('/:id', getUserById)

module.exports = router