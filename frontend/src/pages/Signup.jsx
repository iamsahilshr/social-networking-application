import axios from "axios"
import { toast } from "react-toastify"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

function Signup() {

    const [isSubmitting, setIsSubmitting] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        axios.post("http://localhost:8000/api/users/signup", {
            username: e.target.username.value,
            password: e.target.password.value
        })
            .then((res) => {
                setIsSubmitting(false)
                navigate("/login")
                toast.success("Sign Up Successful!")
            })
            .catch((err) => {
                console.log(err)
                setIsSubmitting(false)
                toast.error(err.response?.data?.message || "Something went wrong!")
            })
    }

    return (
        <>
            <main className="container">
                <div className="mt-[120px] max-w-sm mx-auto">
                    <span className="text-[32px] text-[#000000] block text-center my-4">User Registration</span>

                    <form className="mt-8" onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="form-label" htmlFor="username">Username</label>
                            <input className="form-control" id="username" type="text" name="username" placeholder="Username" required />
                        </div>

                        <div className="mb-4">
                            <label className="form-label" htmlFor="password">Password</label>
                            <input className="form-control" id="password" type="password" name="password" placeholder="Password" required />
                        </div>

                        <p className="mt-2 mb-8">Already an user? <Link className="text-blue-500" to="/login">Login</Link></p>

                        <div className="text-center">
                            <button
                                className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 cursor-pointer disabled:cursor-no-drop"
                                disabled={isSubmitting}
                                type="submit"
                            >
                                <span>Sign Up</span>
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    )
}

export default Signup