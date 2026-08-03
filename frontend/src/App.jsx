import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { ToastContainer } from "react-toastify"
import axios from "axios"
import { useEffect, useState } from "react"

import { setReduxUser } from "./redux/slice/userSlice"
import { useDispatch } from "react-redux"

import RootLayout from "./components/RootLayout"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import Profile from "./pages/Profile"
import UserProfile from "./pages/UserProfile"

function App() {

  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState(true)

  const router = createBrowserRouter([
    {
      path: "",
      element: <RootLayout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "login",
          element: <Login />
        },
        {
          path: "signup",
          element: <Signup />
        },
        {
          path: "profile",
          element: <Profile />
        },
        {
          path: "profile/:id",
          element: <UserProfile />
        },
      ]
    }
  ])

  useEffect(() => {
    let access_token = localStorage.getItem("access_token")

    if (access_token) {
      axios.get("http://localhost:8000/api/users/get-user", {
        headers: {
          Authorization: `Bearer ${access_token}`
        }
      })
        .then((res) => {
          dispatch(setReduxUser(res.data))
          setIsLoading(false)
        })
        .catch((err) => {
          console.log(err)
          localStorage.removeItem("access_token")
          setIsLoading(false)
        })
    } else {
      setIsLoading(false)
    }
  }, [])

  if (isLoading) {
    return <div>Loading . . .</div>
  }

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  )
}

export default App