import React from 'react'
import Home from './Home'
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

export default function Category() {

    let [categoryList, setCategoryList] = useState([])
    let [formData, setFormData] = useState({
        category: '',
        _id: ''
    })


    let saveCategory = (e) => {
        e.preventDefault()

        if (formData._id) {
            axios.put(`http://localhost:8000/api/inventory/category/update/${formData._id}`, formData)
                .then((res) => {
                    toast.success("Category Updated Successfully")
                    setFormData({
                        category: '',
                        _id: ''
                    })
                    getAllCategory()
                })
        }
        else {
            axios.post(`http://localhost:8000/api/inventory/category/insert`, formData)
                .then((res) => {
                    toast.success("Category Saved Successfully")
                    setFormData({
                        category: '',
                    })
                    getAllCategory()
                })
        }
    }


    let getAllCategory = () => {
        axios.get(`http://localhost:8000/api/inventory/category/read`)
            .then((res) => {
                console.log("Raw API Response:", res.data)  // 👀 Check this
                return res.data
            })
            .then((finalData) => {
                if (finalData.status === 1) {
                    console.log("Final Data for table:", finalData.categoryList) // 👀 Check this
                    setCategoryList(finalData.category)
                }
            })
    }

    let deleteRow = (delid) => {
        axios.delete(`http://localhost:8000/api/inventory/category/delete/${delid}`)
            .then((res) => {
                toast.success("Category Deleted Successfully")
                getAllCategory()
            })
    }


    let editRow = (editid) => {
        axios.get(`http://localhost:8000/api/inventory/category/single/${editid}`)
            .then((res) => {
                let categoryList = res.data
                setFormData(categoryList.category)
            })
    }


    let getValue = (e) => {
        let inputName = e.target.name
        let inputValue = e.target.value
        let olddata = { ...formData }

        olddata[inputName] = inputValue
        setFormData(olddata)
    }

    useEffect(() => {
        getAllCategory()
    }, [])


    return (
        <div className='min-h-screen bg-gray-200'>
            <Home />
            <div className="ml-64">
                <main className="p-6">

                    <h1 className="text-2xl font-bold text-gray-800 mb-6">Product Categories</h1>


                    <div className="bg-white shadow rounded-lg p-6">

                        <div className='grid grid-cols-[20%_auto] gap-10'>
                            <div className='bg-white-200 p-4'>
                                <h4 className="text-[20px] font-bold">Add Categories</h4>

                                <form onSubmit={saveCategory}>
                                    <div className="py-3">
                                        <label className="block text-sm font-medium text-gray-700 mb-3">Category Name</label>
                                        <input type="text" placeholder="Enter Category" name='category' value={formData.category} onChange={getValue} className="w-full p-2 border rounded" required/>
                                    </div>

                                    <div className="py-3">
                                        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                                            {formData._id ? 'Update' : 'Save'}
                                        </button>
                                    </div>
                                </form>
                            </div>

                            {/* Table Body */}
                            <div className='bg-gray-100 p-4'>

                                <h2 className="text-[20px] font-bold mb-2">Category List</h2>

                                <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                                            <tr>
                                                <th scope="col" className="px-6 py-3">
                                                    Sr no
                                                </th>
                                                <th scope="col" className="px-6 py-3">
                                                    Category Name
                                                </th>
                                                <th scope="col" className="px-14 py-3">
                                                    Action
                                                </th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {categoryList && categoryList.length > 0 ? (
                                                categoryList.map((item, index) => (
                                                    <tr key={item.id || index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                                        <td className="px-6 py-4">{index + 1}</td>
                                                        <td className="px-6 py-4">{item.category}</td>
                                                        <td className="px-6 py-4 flex justify-start">
                                                            <button onClick={() => editRow(item._id)} className="py-1 px-2 text-sm font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 mx-3">Edit</button>
                        
                                                            <button onClick={() => { deleteRow(item._id) }} className="py-1 px-2 text-sm font-medium rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
                                                        </td>
                                                    </tr>
                                                ))
                                            ) : (
                                                <tr>
                                                    <td colSpan="7" className="text-center py-4 text-gray-500">
                                                        No Data found
                                                    </td>
                                                </tr>
                                            )}

                                        </tbody>
                                    </table>
                                </div>
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
