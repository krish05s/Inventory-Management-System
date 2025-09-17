import React, { useEffect, useState } from 'react'
import Home from './Home'
import axios from 'axios'

export default function Members() {

  let [memberList, setMemberList] = useState([])

  let userData = () => {
    axios.get('http://localhost:8000/api/inventory/members')
      .then((res) => {
        return res.data
      })
      .then((finalData) => {
        if (finalData.status === 1) {
          setMemberList(finalData.users)
        }
      })
      .catch((err) => {
        console.error("API Error:", err)
      })

    }

    useEffect(() => {
      userData()
    }, [])

  

  return (
    <div className="min-h-screen bg-gray-200">
      <Home />

      {/* Main Content */}
      <main className="ml-64 flex-1 p-6">

        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Dashboard
        </h1>

        {/* Body */}
        <div className="bg-white shadow rounded-lg p-6 min-h-[90%]">
          <table className="w-full text-sm text-left text-gray-500">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3">
                  Sr No
                </th>
                <th scope="col" className="px-6 py-3">
                  Name
                </th>
                <th scope="col" className="px-6 py-3">
                  Email
                </th>
                <th scope="col" className="px-6 py-3">
                  Contact
                </th>

              </tr>
            </thead>
            <tbody>
              {memberList && memberList.length > 0 ? (
                memberList.map((item, index) => (
                  <tr key={item.id || index} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4">{item.name}</td>
                    <td className="px-6 py-4">{item.email}</td>
                    <td className="px-6 py-4">{item.phone}</td>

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
    </div>
  )
}
