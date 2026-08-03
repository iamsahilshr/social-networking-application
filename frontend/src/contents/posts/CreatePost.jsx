import axios from "axios"
import { toast } from "react-toastify"
import { useState } from "react"

function CreatePost({ fetchPosts }) {

    const [isSubmitting, setIsSubmitting] = useState(false)

    const createPost = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        axios.post("http://localhost:8000/api/posts", {
            content: e.target.content.value
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        }).then(() => {
            toast.success("Post Created!")
            fetchPosts()
            e.target.reset()
        }).catch((err) => {
            toast.error(err.response?.data?.message || "Failed to create post.")
        }).finally(() => {
            setIsSubmitting(false)
        })
    }

    return (
        <>
            <div className="container border rounded-lg p-4 mb-6">
                <form onSubmit={createPost}>
                    <textarea
                        className="border rounded-lg w-full p-3"
                        name="content"
                        placeholder="What's on your mind?"
                        required
                    />

                    <div className="text-right mt-3">
                        <button
                            className="border rounded-full px-4 py-2 bg-blue-400 text-white cursor-pointer disabled:cursor-no-drop"
                            disabled={isSubmitting}
                            type="submit">
                            <span>Post</span>
                        </button>
                    </div>
                </form>
            </div>
        </>
    )
}

export default CreatePost