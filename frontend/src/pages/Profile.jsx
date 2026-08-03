import axios from "axios"
import { toast } from "react-toastify"
import { useEffect, useState } from "react"

import { setReduxUser } from "../redux/slice/userSlice"
import { useDispatch, useSelector } from "react-redux"

import PostCard from "../contents/posts/PostCard"

function Profile() {

    const [posts, setPosts] = useState([])
    const [isEditing, setIsEditing] = useState(false)

    const reduxUser = useSelector((reduxStore) => reduxStore.user.value)

    const myPosts = posts.filter((el) => {
        return el.author._id === reduxUser._id
    })

    const dispatch = useDispatch()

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

    const updateProfile = (e) => {
        e.preventDefault()

        axios.put("http://localhost:8000/api/users/profile", {
            username: e.target.username.value,
            bio: e.target.bio.value,
            profilePicture: e.target.profilePicture.value
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("access_token")}`
            }
        })
            .then((res) => {
                toast.success("Profile Updated!")
                dispatch(setReduxUser(res.data.user))
                setIsEditing(false)
            })
            .catch((err) => {
                console.log(err)
                toast.error(err.response?.data?.message || "Profile Update Failed")
            })
    }

    return (
        <>
            <div className="container max-w-2xl py-6">
                <div>
                    {
                        isEditing ?
                            (
                                <div>
                                    <form
                                        className="flex flex-col items-center gap-3 w-full max-w-md mx-auto"
                                        onSubmit={updateProfile}
                                    >
                                        <div className="w-full">
                                            <label
                                                className="block mb-1"
                                                htmlFor="username"
                                            >
                                                Username
                                            </label>
                                            <input
                                                className="form-control"
                                                id="username"
                                                type="text"
                                                name="username"
                                                defaultValue={reduxUser?.username}
                                            />
                                        </div>

                                        <div className="w-full">
                                            <label
                                                className="block mb-1"
                                                htmlFor="bio"
                                            >
                                                Bio

                                            </label>
                                            <textarea
                                                className="border rounded-lg w-full px-3 py-2 min-h-[100px]"
                                                id="bio"
                                                name="bio"
                                                defaultValue={reduxUser?.bio}
                                            />
                                        </div>

                                        <div className="w-full">
                                            <label
                                                className="block mb-1"
                                                htmlFor="profilePicture"
                                            >
                                                Profile Picture

                                            </label>
                                            <input
                                                className="form-control"
                                                id="profilePicture"
                                                type="text"
                                                name="profilePicture"
                                                defaultValue={reduxUser?.profilePicture}
                                            />
                                        </div>

                                        <div className="flex justify-between gap-4">
                                            <button className="border rounded-lg px-3 py-2" type="submit">Save</button>
                                            <button className="border rounded-lg px-3 py-2" onClick={() => setIsEditing(false)} type="button">Cancel</button>
                                        </div>

                                    </form>
                                </div>
                            )
                            :
                            (
                                <div className="border rounded-lg p-6 my-6">
                                    <div className="flex flex-col items-center">
                                        <img
                                            className="border w-24 h-24 rounded-full object-cover mb-4"
                                            src={reduxUser?.profilePicture || "https://via.placeholder.com/40"}
                                            alt=""
                                        />

                                        <h2 className="text-2xl font-semibold">
                                            {reduxUser?.username}
                                        </h2>

                                        <p className="text-gray-500 mt-1">
                                            {reduxUser?.bio || "No bio yet."}
                                        </p>

                                        <div className="mt-4">
                                            <span>
                                                <strong>{myPosts.length}</strong> Posts
                                            </span>
                                        </div>

                                        <button
                                            className="border rounded-lg px-4 py-2 mt-4"
                                            onClick={() => setIsEditing(true)}
                                        >
                                            <span>Edit Profile</span>
                                        </button>
                                    </div>
                                </div>
                            )
                    }
                </div>

                <h2 className="text-xl font-semibold mb-4">My Posts</h2>

                <div>
                    {
                        myPosts.length > 0 ? (
                            <div>
                                {
                                    myPosts.map((post) => {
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
                        )
                            : (
                                <div>
                                    <p className="text-center text-gray-500">
                                        You haven't created any posts yet.
                                    </p>
                                </div>
                            )
                    }
                </div>
            </div>
        </>
    )
}

export default Profile