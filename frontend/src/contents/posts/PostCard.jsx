import axios from "axios"
import { toast } from "react-toastify"
import { useState } from "react"

import { useSelector } from "react-redux"

function PostCard({ post, fetchPosts }) {

    const reduxUser = useSelector((reduxStore) => reduxStore.user.value)

    const [isEditing, setIsEditing] = useState(false)
    const [content, setContent] = useState(post.content)
    const [comment, setComment] = useState("")

    const updatePost = () => {
        axios.put(`http://localhost:8000/api/posts/${post._id}`, {
            content: content
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        })
            .then((res) => {
                toast.success("Post Updated.")
                setIsEditing(false)
                fetchPosts()
            })
            .catch((err) => {
                toast.error(err.response?.data?.message || "Update Failed.")
            })
    }

    const deletePost = (id) => {
        axios.delete(`http://localhost:8000/api/posts/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        })
            .then((res) => {
                toast.success("Post Deleted!")
                fetchPosts()
            })
            .catch((err) => {
                console.log(err)
                toast.error(err.response?.data?.message || "Deletion Failed.")
            })
    }

    const like = () => {
        axios.put(`http://localhost:8000/api/posts/${post._id}/like`, {}, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        })
            .then((res) => {
                toast.success(res.data.message)
                fetchPosts()
            })
            .catch((err) => {
                toast.error(err.response?.data?.message || "Something went wrong")
            })
    }

    const alreadyLiked = post.likes.some((id) => {
        return id.toString() === reduxUser?._id
    })

    const addComment = (e) => {
        e.preventDefault()

        axios.post(`http://localhost:8000/api/posts/${post._id}/comment`, {
            text: comment
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        })
            .then((res) => {
                toast.success("Comment Added!")
                setComment("")
                fetchPosts()
            })
            .catch((err) => {
                toast.error(err.response?.data?.message || "Failed to add comment")
            })
    }

    return (
        <>
            <div className="border rounded-lg p-4 mb-4">
                <div className="flex justify-between">
                    <div className="flex items-center gap-3 ">
                        <img
                            className="border w-10 h-10 rounded-full object-cover"
                            src={post.author.profilePicture || "https://via.placeholder.com/40"}
                            alt=""
                        />

                        <div>
                            <p>{post.author.username}</p>
                            <small className="text-gray-500">
                                {new Date(post.createdAt).toLocaleString()}
                            </small>
                        </div>
                    </div>

                    <div>
                        {
                            reduxUser?._id === post.author._id
                            &&
                            (
                                <div className="flex gap-2">
                                    <button
                                        className="text-yellow-500"
                                        onClick={() => {
                                            setIsEditing(true)
                                        }}
                                    >
                                        <span>Edit</span>
                                    </button>

                                    <button
                                        className="text-red-500"
                                        onClick={() => deletePost(post._id)}
                                    >
                                        <span>Delete</span>
                                    </button>
                                </div>
                            )
                        }
                    </div>
                </div>

                <div>
                    {
                        isEditing ?
                            <div>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                />

                                <button onClick={updatePost}>Save</button>

                                <button onClick={() => {
                                    setContent(post.content)
                                    setIsEditing(false)
                                }}>Cancel</button>
                            </div>
                            :
                            <div>
                                <p className="whitespace-pre-wrap my-2">{post.content}</p>
                            </div>
                    }
                </div>

                <div className="flex justify-between border-b pb-3 text-sm text-gray-500">
                    <span>
                        {post.likes.length} Likes
                    </span>

                    <span>
                        {post.comments.length} Comments
                    </span>
                </div>

                <div className="py-3">
                    <button
                        className="border rounded p-1 cursor-pointer"
                        onClick={like}
                    >
                        {alreadyLiked ? "Unlike" : "Like"}
                    </button>
                </div>

                <div>
                    <form
                        className="flex gap-2 mb-1"
                        onSubmit={addComment}
                    >
                        <input
                            className="border rounded-lg px-3 py-2"
                            type="text"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Write a comment . . ." />

                        <button
                            className="border rounded-lg px-4 py-2"
                            type="submit"
                        >
                            <span>Comment</span>
                        </button>
                    </form>
                </div>

                <div className="pt-3">
                    {
                        post.comments.map((comment) => {
                            return (
                                <div
                                    className="flex items-center gap-2"
                                    key={comment._id}
                                >
                                    <img
                                        className="border w-8 h-8 rounded-full object-cover"
                                        src={post.author.profilePicture || "https://via.placeholder.com/32"}
                                        alt=""
                                    />

                                    <div className="bg-gray-100 rounded-lg px-3 py-2">
                                        <p className="font-semibold text-sm">
                                            {comment.author.username}
                                        </p>

                                        <p className="text-sm">
                                            {comment.text}
                                        </p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default PostCard