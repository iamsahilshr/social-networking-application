import axios from "axios"
import { Link } from "react-router-dom"
import { useEffect, useState } from "react"

import { useSelector } from "react-redux"

import CreatePost from "../contents/posts/CreatePost"
import PostCard from "../contents/posts/PostCard"
import PostSearch from "../contents/posts/PostSearch"

function Home() {

    let reduxUser = useSelector((reduxStore) => reduxStore.user.value)

    const [posts, setPosts] = useState([])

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
        fetchPosts()
    }, [])

    return (
        <>
            <div className="container max-w-2xl py-6">
                <PostSearch />

                <CreatePost fetchPosts={fetchPosts} />

                <h2 className="text-xl font-semibold mb-4">Your Feed</h2>

                <div>
                    {
                        posts.map((post) => {
                            return (
                                <PostCard
                                    key={post._id}
                                    post={post}
                                    fetchPosts={fetchPosts}
                                />
                            )
                        })
                    }
                </div>
            </div>
        </>
    )
}

export default Home