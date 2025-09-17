import axios from 'axios';
import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';


export default function Login() {

    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    let handlechange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    let handleLogin = async (e) => {
        e.preventDefault()
        console.log(formData)

        try {
            let res = await axios.post('http://localhost:8000/api/inventory/login', formData, {
                headers: { 'Content-Type': 'application/json' },
            }
            )

            if (res.status === 200) {
                sessionStorage.setItem('isLoggedIn', 'true')
                localStorage.setItem('user_id', res.data._id)
                toast.success('Login Successful')
                navigate('/dashboard')
                setFormData({
                    email: '',
                    password: ''
                })
            } 
            if (res.status === 400){
                toast.error('Invalid Credentials')
            }
        } catch (error) {
            toast.error('Invalid Credentials')
            console.error(error)
        }
    }

    return (

        <div className="min-h-screen bg-gray-100 flex flex-col">

            <h1 className="text-3xl font-bold text-gray-800 text-center mt-8">
                Inventory Management System
            </h1>

            <div className="flex flex-1 items-center justify-center p-4">
                <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">
                    <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
                        Login
                    </h2>

                    <form className="space-y-4" onSubmit={handleLogin}>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"> Email </label>
                            <input type="email" placeholder="Enter your email" name="email" onChange={handlechange} value={formData.email}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"> Password </label>
                            <input type="password" placeholder="Enter your password" name="password" onChange={handlechange} value={formData.password}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" requird />
                        </div>

                        <div className="flex items-center justify-between">
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                                Login
                            </button>

                            <p className="text-sm text-gray-600">
                                Create Account?{" "}
                                <Link to="/" className="text-blue-600 hover:underline">
                                    Register
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
