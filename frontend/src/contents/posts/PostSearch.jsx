import axios from "axios"
import { useState } from "react"

import PostCard from "./PostCard"

function PostSearch() {

    const [search, setSearch] = useState("")
    const [posts, setPosts] = useState([])

    const searchPosts = (e) => {
        const value = e.target.value

        setSearch(value)

        if (!value) {
            setPosts([])
            return
        }

        axios.get(`http://localhost:8000/api/posts/search?search=${value}`)
            .then((res) => {
                setPosts(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <>
            <div className="container max-w-2xl mx-auto my-6">

                <input
                    className="border rounded-lg px-3 py-2 w-full"
                    type="text"
                    value={search}
                    onChange={searchPosts}
                    placeholder="Search posts..."
                />

                <div className="mt-4">

                    {
                        posts.length > 0 ? (
                            posts.map((post) => {
                                return (
                                    <PostCard
                                        key={post._id}
                                        post={post}
                                        fetchPosts={() => { }}
                                    />
                                )
                            })
                        ) : (
                            search && (
                                <p className="text-center text-gray-500">
                                    No posts found.
                                </p>
                            )
                        )
                    }

                </div>

            </div>
        </>
    )
}

export default PostSearch