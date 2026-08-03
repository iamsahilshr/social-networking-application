const express = require('express')

const { checkAuthentication } = require('../middleware/checkAuthentication')
const { like, comment } = require('../controllers/reaction')

const router = express.Router()

router.put('/:id/like', checkAuthentication, like)
router.post('/:id/comment', checkAuthentication, comment)

module.exports = router