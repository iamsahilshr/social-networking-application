import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"

import { useDispatch, useSelector } from "react-redux"
import { logoutReduxUser } from "../redux/slice/userSlice"

import UserSearch from "../contents/users/UserSearch"

function Header() {

    const reduxUser = useSelector((reduxStore) => reduxStore.user.value)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    return (
        <>
            <header className="bg-blue-400 text-white py-4">
                <nav className="container flex justify-between items-center">
                    <div>
                        <Link className="text-2xl font-semibold" to="/">Social App</Link>
                    </div>

                    <div>
                        <Link to="/">Home</Link>
                    </div>

                    <div>
                        <UserSearch />
                    </div>

                    <div>
                        {
                            reduxUser ? (
                                <div className="flex justify-between gap-12">
                                    <Link to="/profile">Profile</Link>

                                    <div className="flex gap-2">
                                        <img
                                            className="border w-9 h-9 rounded-full object-cover"
                                            src={reduxUser.profilePicture || "https://via.placeholder.com/40"}
                                            alt=""
                                        />

                                        <span>{reduxUser.username}</span>
                                    </div>

                                    <span
                                        className="cursor-pointer"
                                        onClick={() => {
                                            dispatch(logoutReduxUser())
                                            toast("Logged Out !")
                                            navigate("/")
                                        }}>Logout</span>
                                </div>
                            )
                                :
                                <div className="flex justify-between gap-4">
                                    <Link to="/login">Login</Link>
                                    <Link to="/signup">Sign Up</Link>
                                </div>
                        }
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Header