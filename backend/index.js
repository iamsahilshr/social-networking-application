const express = require('express')
const app = express()
require('./config/database')
const cors = require('cors')
const fileUpload = require('express-fileupload')

const userRoutes = require('./routes/user')
const postRoutes = require('./routes/post')
const profileRoutes = require('./routes/profile')
const reactionRoutes = require('./routes/reaction')

app.use(express.json())
app.use(cors())
app.use(fileUpload())

app.use('/api/users', userRoutes)
app.use('/api/posts', postRoutes)
app.use('/api/users/profile', profileRoutes)
app.use('/api/posts', reactionRoutes)

app.listen(8000, () => {
    console.log('Server is running on http://localhost:8000')
})