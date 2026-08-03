import axios from "axios"
import { useParams } from "react-router-dom"
import { useEffect, useState } from "react"

import PostCard from "../contents/posts/PostCard"

function UserProfile() {

    const { id } = useParams()

    const [user, setUser] = useState(null)
    const [posts, setPosts] = useState([])

    const fetchUser = () => {
        axios.get(`http://localhost:8000/api/users/${id}`)
            .then((res) => {
                setUser(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    const fetchPosts = () => {
        axios.get("http://localhost:8000/api/posts")
            .then((res) => {
                setPosts(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    useEffect(() => {
        fetchUser()
        fetchPosts()
    }, [id])

    const userPosts = posts.filter((post) => {
        return post.author._id === user?._id
    })

    return (
        <>
            <div>
                {
                    user && (
                        <div className="container max-w-2xl mx-auto py-6">

                            <div className="border rounded-lg p-6 mb-6">

                                <div className="flex flex-col items-center">

                                    <img
                                        className="w-24 h-24 rounded-full object-cover"
                                        src={
                                            user.profilePicture ||
                                            "https://via.placeholder.com/100"
                                        }
                                        alt=""
                                    />

                                    <h1 className="text-2xl font-semibold mt-4">
                                        {user.username}
                                    </h1>

                                    <p className="text-gray-500 mt-1">
                                        {user.bio || "No bio yet."}
                                    </p>

                                    <span className="mt-4">
                                        {userPosts.length} Posts
                                    </span>

                                </div>

                            </div>

                            <h2 className="text-xl font-semibold mb-4">
                                Posts
                            </h2>

                            {
                                userPosts.length > 0 ? (
                                    userPosts.map((post) => {
                                        return (
                                            <PostCard
                                                key={post._id}
                                                post={post}
                                                fetchPosts={fetchPosts}
                                            />
                                        )
                                    })
                                ) : (
                                    <p className="text-center text-gray-500">
                                        No posts yet.
                                    </p>
                                )
                            }

                        </div>
                    )
                }
            </div>
        </>
    )
}

export default UserProfile