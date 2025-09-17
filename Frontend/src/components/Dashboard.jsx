import React, { useEffect, useState } from "react";
import axios from "axios";
import Home from "./Home";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [members, setMembers] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    // Members
    axios.get("http://localhost:8000/api/inventory/members")
      .then((res) => {
        setMembers(res.data.users || []);
      })
      .catch((err) => console.error("Error fetching members:", err));

    // Categories
    axios.get("http://localhost:8000/api/inventory/category/read")
      .then((res) => {
        setCategories(res.data.category || []);
      })
      .catch((err) => console.error("Error fetching categories:", err));

    // Products
    axios.get("http://localhost:8000/api/inventory/stock/read")
      .then((res) => {
        setProducts(res.data.stock || []);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);


  const totalProducts = products.length;
  const totalMembers = members.length;
  const totalCategories = categories.length;


  const outOfStock = products.filter((p) => Number(p.stock) === 0);
  const lowStock = products.filter((p) => Number(p.stock) > 0 && Number(p.stock) <= 5);

  return (
    <div className="min-h-screen bg-gray-200">
      <Home />

      {/* Main Content */}
      <main className="ml-64 flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>

        <div className="bg-white shadow rounded-lg p-6 min-h-[90%]">
          <h4 className="font-bold text-center mb-5">Inventory Management System</h4>

          {/* Top Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-5">
            <div className="bg-gray-100 text-black p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-lg font-semibold">Products</h2>
              <p className="text-3xl font-bold">{totalProducts}</p>
            </div>
            <div className="bg-gray-100 text-black p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-lg font-semibold">Members</h2>
              <p className="text-3xl font-bold">{totalMembers}</p>
            </div>
            <div className="bg-gray-100 text-black p-6 rounded-lg shadow-lg text-center">
              <h2 className="text-lg font-semibold">Categories</h2>
              <p className="text-3xl font-bold">{totalCategories}</p>
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Out of Stock */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2">Out of Stock Products</h3>
              {outOfStock.length > 0 ? (
                outOfStock.map((p) => (
                  <p key={p._id} className="text-gray-600">
                    Product : {p.product} <span className="italic"></span>
                  </p>
                ))
              ) : (
                <p className="text-gray-500 italic">No out of stock products</p>
              )}
            </div>

            {/* Low Stock */}
            <div className="bg-gray-100 p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-2">Low Stock Products</h3>
              {lowStock.length > 0 ? (
                <ul className="text-gray-600">
                  {lowStock.map((p) => (
                    <li key={p._id}>
                      <span className="font-semibold">Product : {p.product}</span> - {p.stock} left{" "}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic">No low stock products</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
