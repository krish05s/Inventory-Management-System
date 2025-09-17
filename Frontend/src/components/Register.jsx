import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { toast } from 'react-toastify';

export default function Register() {

    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
    })

    const handlechange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleRegister = async (e) => {
        e.preventDefault()
        console.log(formData)

        try {
            let res = await axios.post('http://localhost:8000/api/inventory/register', formData,{
                    headers: { 'Content-Type': 'application/json' },
                }
            )

            if (res.status === 201) {
                sessionStorage.setItem('isLoggedIn', 'true')
                localStorage.setItem('user_id', res.data._id)
                toast.success('Registration Successful')
                navigate('/dashboard')
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    password: '',
                })
            } else {
                toast.error('Invalid Credentials')
            }
        } catch (error) {
            toast.error('Invalid Credentials')
            console.error(error)
        }
    }


return (

    <div>
        <div className="min-h-screen bg-gray-100 flex flex-col">
    
            <h1 className="text-3xl font-bold text-gray-800 text-center mt-8">
                Inventory Management System
            </h1>
    
            <div className="flex flex-1 items-center justify-center p-4">
                <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-8">
                    <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
                        Create Account
                    </h2>


                    <form className="space-y-4" onSubmit={handleRegister}>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input type="text" placeholder="Enter your name" name="name" onChange={handlechange} value={formData.name}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input type="email" placeholder="Enter your email" name="email" onChange={handlechange} value={formData.email}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"> Mobile </label>
                            <input type="tel" placeholder="Enter your mobile number" name="phone" onChange={handlechange} value={formData.phone}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1"> Password </label>
                            <input type="password" placeholder="Enter your password" name="password" onChange={handlechange} value={formData.password}
                                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none" required />
                        </div>

                        <div className="flex items-center justify-between">
                            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                                Register
                            </button>

                            <p className="text-sm text-gray-600">
                                Already Account?{" "}
                                <Link to="/login" className="text-blue-600 hover:underline">
                                    Login
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
)
}
