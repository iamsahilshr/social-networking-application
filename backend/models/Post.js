const mongoose = require('mongoose')

const Schema = mongoose.Schema
const ObjectId = Schema.ObjectId

const postSchema = new Schema(
    {
        content: {
            type: String,
            required: true
        },

        author: {
            type: ObjectId,
            ref: "User",
            required: true
        },

        likes: [
            {
                type: ObjectId,
                ref: "User"
            }
        ],

        comments: [
            {
                text: {
                    type: String,
                    required: true
                },

                author: {
                    type: ObjectId,
                    ref: "User",
                    required: true
                },

                createdAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ]
    }, {
    timestamps: true
}
)

const Post = mongoose.model('Post', postSchema)

module.exports = Post