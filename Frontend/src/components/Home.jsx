import React, { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'



export default function Home() {

  const navigate = useNavigate()
  const isLoggedIn = sessionStorage.getItem("isLoggedIn")

  // 🔒 Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      toast.error("Please login first")
      navigate("/login")
    }
  }, [isLoggedIn, navigate])

  let handleProtectedClick = (path) => {
    if (isLoggedIn) {
      navigate(path)
    } else {
      toast.error("Please login first")
      navigate("/login")
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem("isLoggedIn");
    navigate("/login"); // redirect without full reload
  };


  return (

    <>
      {/* Sidebar */}
  
      <div>
        <aside className="w-64 bg-gray-900 text-white fixed top-0 left-0 h-full shadow-lg">
          <div className="p-4 text-2xl font-bold border-b border-gray-700">
            Inventory MS
          </div>
          <nav className="mt-4">
            <ul>
              <li className="px-4 py-3 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                <span><i class="bi bi-house-door"></i></span>
                <button onClick={() => handleProtectedClick("/dashboard")}>Dashboard</button>
              </li>
              <li className="px-4 py-3 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                <span><i class="bi bi-clipboard-data"></i></span>
                <button onClick={() => handleProtectedClick("/stock")}>Products</button>
              </li>
              <li className="px-4 py-3 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                <span><i class="bi bi-three-dots"></i></span>
                <button onClick={() => handleProtectedClick("/category")}>Category</button>
              </li>
              <li className="px-4 py-3 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                <span><i class="bi bi-people"></i></span>
                <button onClick={() => handleProtectedClick("/members")}>Members</button>
              </li>
              <li className="px-4 py-3 hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                <span><i class="bi bi-box-arrow-right"></i></span>
                <button onClick={handleLogout}>Logout</button>
              </li>

            </ul>
          </nav>
        </aside>
      </div>

      {/* Main Content */}

    </>

  )
}
