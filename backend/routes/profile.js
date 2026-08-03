const express = require('express')

const { fetchProfile, updateProfile } = require('../controllers/profile')
const { checkAuthentication } = require('../middleware/checkAuthentication')

const router = express.Router()

router.get('/:id', fetchProfile)
router.put('', checkAuthentication, updateProfile)

module.exports = router