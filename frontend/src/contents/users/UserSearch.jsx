import axios from "axios"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function UserSearch() {

    const navigate = useNavigate()

    const [search, setSearch] = useState("")
    const [users, setUsers] = useState([])

    const searchUsers = (e) => {
        const value = e.target.value

        setSearch(value)

        if (!value) {
            setUsers([])
            return
        }

        axios.get(`http://localhost:8000/api/users/search?q=${value}`)
            .then((res) => {
                console.log(res.data)
                setUsers(res.data)
            })
            .catch((err) => {
                console.log(err)
            })
    }

    return (
        <>
            <div className="relative">
                <input
                    className="border rounded-lg px-3 py-2 w-64"
                    type="text"
                    value={search}
                    onChange={searchUsers}
                    placeholder="Search"
                />

                <div>
                    {
                        users.length > 0 && (
                            <div className="absolute top-full left-0 mt-1 w-64 bg-white border rounded-lg shadow-lg z-50">
                                {
                                    users.map((user) => {
                                        return (
                                            <div
                                                key={user._id}
                                                className="flex items-center gap-3 p-3 border-b hover:bg-gray-100"
                                                onClick={() => {
                                                    setSearch("")
                                                    setUsers([])
                                                    navigate(`/profile/${user._id}`)
                                                }}
                                            >
                                                <img className="w-10 h-10 rounded-full object-cover" src={user.profilePicture || "https://via.placeholder.com/40"} alt="" />

                                                <div>
                                                    <p className="font-semibold text-black">
                                                        {user.username}
                                                    </p>

                                                    <p className="text-sm text-gray-500">
                                                        {user.bio || "No bio"}
                                                    </p>
                                                </div>
                                            </div>
                                        )
                                    })
                                }
                            </div>
                        )
                    }
                </div>
            </div>
        </>
    )
}

export default UserSearch