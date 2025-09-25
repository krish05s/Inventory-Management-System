import React, { useEffect, useState } from "react";
import Home from "./Home";
import axios from "axios"
import { toast } from "react-toastify";

export default function Stock() {
    const [open, setOpen] = useState(false);
    const [billOpen, setBillOpen] = useState(false);
    const [billData, setBillData] = useState(null);

    let [categories, setCategories] = useState([]);
    let [stockList, setStockList] = useState([])
    let [formData, setFormData] = useState({
        product: "",
        category: "",
        company: "",
        price: "",
        stock: "",
        _id: ""
    });

    useEffect(() => {
        axios.get("http://localhost:8000/api/inventory/category/read")
            .then((res) => {
                console.log("Category API Response:", res.data);
                if (res.data.status === 1) {
                    setCategories(res.data.category);
                }
            })
            .catch((err) => console.log(err));
    }, []);


    let saveStock = (e) => {
        e.preventDefault()

        if (formData._id) {
            axios.put(`http://localhost:8000/api/inventory/stock/update/${formData._id}`, formData)
                .then((res) => {
                    console.log(res)
                    toast.success("Stock Updated Successfully")
                    setFormData({
                        product: '',
                        category: '',
                        company: '',
                        price: '',
                        stock: '',
                        _id: ''
                    })
                    getAllStocks()
                    setOpen(false)
                })
        }
        else {
            axios.post(`http://localhost:8000/api/inventory/stock/insert`, formData)
                .then((res) => {
                    console.log(res)
                    toast.success("Stocks Saved Successfully")
                    setFormData({
                        product: '',
                        category: '',
                        company: '',
                        price: '',
                        stock: ''
                    })
                    setOpen(false)
                    getAllStocks()
                })
        }
    }


    let getAllStocks = () => {
        axios.get(`http://localhost:8000/api/inventory/stock/read`)
            .then((res) => {
                console.log("Raw API Response:", res.data)
                return res.data
            })
            .then((finalData) => {
                if (finalData.status === 1) {
                    console.log("Final Data for table:", finalData.stockList)
                    setStockList(finalData.stock)
                }
            })
    }

    let deleteRow = (delid) => {
        axios.delete(`http://localhost:8000/api/inventory/stock/delete/${delid}`)
            .then((res) => {
                toast.success("Stocks Deleted Successfully")
                getAllStocks()
            })
    }


    let editRow = (editid) => {
        axios.get(`http://localhost:8000/api/inventory/stock/single/${editid}`)
            .then((res) => {
                let stockList = res.data
                setFormData(stockList.stock)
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
        getAllStocks()
    }, [])

    const getCategoryName = (id) => {
        const cat = categories.find((c) => c._id === id);
        return cat ? cat.category : "Unknown";
    };

    const openBill = (item) => {
        const price = parseFloat(item.price);
        const gstAmount = price * 0.18;
        const pricePerItem = price + gstAmount;
        const totalPrice = pricePerItem * parseInt(item.stock);

        setBillData({
            company: item.company,
            product: item.product,
            category: getCategoryName(item.category),
            stock: item.stock,
            basePrice: item.price,
            gstAmount,
            pricePerItem,
            totalPrice,
        });
        setBillOpen(true); 
    };


    return (
        <div className="min-h-screen bg-gray-200">
            <Home />

            {/* Main Content */}
            <main className="ml-64 flex-1 p-6">

                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    Product Stock List
                </h1>

                {/* Body */}
                <div className="bg-white shadow rounded-lg p-6 min-h-[90%]">
                    <div className="flex items-center justify-end mb-3">

                        <button type="button" onClick={() => setOpen(true)}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition">
                            Add Product
                        </button>
                    </div>

                    <table className="w-full text-sm text-left text-gray-500">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th scope="col" className="px-6 py-3">
                                    Product
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Category
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Company Name
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Price
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Stock
                                </th>
                                <th scope="col" className="px-15 py-3">
                                    Action
                                </th>
                                <th scope="col" className="px-6 py-3">
                                    Generate Invoice
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {stockList && stockList.length > 0 ? (
                                stockList.map((item, index) => (
                                    <tr key={item.id || index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                                        <td className="px-6 py-4">{item.product}</td>
                                        <td className="px-6 py-4">{getCategoryName(item.category)}</td>
                                        <td className="px-6 py-4">{item.company}</td>
                                        <td className="px-6 py-4">{item.price}</td>
                                        <td className="px-6 py-4">{item.stock}</td>
                                        <td className="px-6 py-4 flex justify-start">
                                            <button onClick={() => { editRow(item._id); setOpen(true); }} className="py-1 px-2 text-sm font-medium rounded-lg bg-blue-500 text-white hover:bg-blue-600 mx-3">Edit</button>

                                            <button onClick={() => { deleteRow(item._id) }} className="py-1 px-2 text-sm font-medium rounded-lg bg-red-500 text-white hover:bg-red-600">Delete</button>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button onClick={() => openBill(item)} className="py-1 px-2 text-sm font-medium rounded-lg bg-green-500 text-white hover:bg-green-600">
                                                Generate Bill
                                            </button>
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
            </main>

            {/* Opening Model */}
            {open && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-900/30 z-50">

                    <div className="bg-white rounded-xl shadow-lg p-6 w-[400px] relative">

                        <button onClick={() => setOpen(false)} className="absolute top-2 right-4 text-gray-500 hover:text-gray-800">
                            ✕
                        </button>

                        <h2 className="text-xl font-semibold mb-4">Add Product</h2>

                        <form className="space-y-3" onSubmit={saveStock}>

                            <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                            <input type="text" placeholder="Product Name" name="product" value={formData.product} onChange={getValue} className="w-full p-2 border rounded" />

                            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                            <select className="w-full p-2 border rounded bg-white" name="category" value={formData.category} onChange={getValue}>
                                <option value="">Select Category</option>
                                {categories.map((cat) => (
                                    <option key={cat._id} value={cat._id}>
                                        {cat.category}
                                    </option>
                                ))}
                            </select>

                            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                            <input type="text" placeholder="Company Name" name="company" value={formData.company} onChange={getValue} className="w-full p-2 border rounded" />

                            <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                            <input type="number" placeholder="Price" name="price" value={formData.price} onChange={getValue} className="w-full p-2 border rounded" />

                            <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                            <input type="number" placeholder="Enter Quantity" name="stock" value={formData.stock} onChange={getValue} className="w-full p-2 border rounded" />

                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setOpen(false)} className="px-4 py-2 bg-gray-200 rounded-lg">
                                    Cancel
                                </button>
                                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                                    Save
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}


            {/* Bill Opening Model */}
            {billOpen && billData && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-900/40 z-50">
                    <div className="bg-white rounded-xl shadow-lg p-8 w-[600px] relative">
                       
                        <button onClick={() => setBillOpen(false)} className="absolute top-2 right-4 text-gray-500 hover:text-gray-800">
                            ✕
                        </button>

                        <div className="flex justify-between items-center border-b pb-4 mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">INVOICE</h2>
                            <div className="text-right text-sm text-gray-600">
                                <p>Date: {new Date().toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="flex justify-between mb-6 text-sm text-gray-700">
                            <div>
                                <p className="font-semibold">From:</p>
                                <p>Company: {billData.company}</p>
                            </div>
                        </div>

                        <table className="w-full border border-gray-300 mb-6 text-sm">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="border px-3 py-2 text-left">Item</th>
                                    <th className="border px-3 py-2">Category</th>
                                    <th className="border px-3 py-2">Qty</th>
                                    <th className="border px-3 py-2">Price</th>
                                    <th className="border px-3 py-2">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-3 py-2">{billData.product}</td>
                                    <td className="border px-3 py-2">{billData.category}</td>
                                    <td className="border px-3 py-2 text-center">{billData.stock}</td>
                                    <td className="border px-3 py-2 text-right">₹{billData.basePrice}</td>
                                    <td className="border px-3 py-2 text-right">
                                        ₹{(billData.basePrice * billData.stock)}
                                    </td>
                                </tr>
                            </tbody>
                        </table>

                      
                        <div className="flex justify-end text-sm">
                            <table className="w-1/2">
                                <tbody>
                                    <tr>
                                        <td className="px-3 py-2 text-gray-600">Base Price:</td>
                                        <td className="px-3 py-2 text-right">₹{billData.basePrice}</td>
                                    </tr>
                                    <tr>
                                        <td className="px-3 py-2 text-gray-600">GST (18%):</td>
                                        <td className="px-3 py-2 text-right">₹{billData.gstAmount}</td>
                                    </tr>
                                    <tr className="border-t">
                                        <td className="px-3 py-2 text-gray-600">Price Per Item :</td>
                                        <td className="px-3 py-2 font-bold text-lg text-right">₹{billData.pricePerItem}</td>
                                    </tr>
                                    <tr className="border-t">
                                        <td className="px-3 py-2 font-bold text-lg">Final Total:</td>
                                        <td className="px-3 py-2 font-bold text-lg text-right">₹{billData.totalPrice}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-6 text-xs text-gray-500 text-center">
                            <p>Thank you for your business!</p>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
}
