const express = require('express')

const { fetchAllPosts, fetchSinglePost, createPost, updatePost, deletePost, searchPosts } = require('../controllers/post')
const { checkAuthentication } = require('../middleware/checkAuthentication')

const router = express.Router()

router.get('', fetchAllPosts)
router.get('/search', searchPosts)
router.get('/:id', fetchSinglePost)
router.post('', checkAuthentication, createPost)
router.put('/:id', checkAuthentication, updatePost)
router.delete('/:id', checkAuthentication, deletePost)

module.exports = router