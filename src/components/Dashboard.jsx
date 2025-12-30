import React, { useEffect, useState } from 'react'


function Dashboard() {

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  

  
  useEffect(() => {
    FetchData()
    setLoading(true)
  }, [])


  async function FetchData() {
    const custApi = await fetch('http://localhost:3000/users')
    const custApiResp = await custApi.json()
    console.log(custApiResp)
    setUsers(custApiResp)
    setLoading(false)
  }


  return (
 <div className="overflow-x-auto p-4">
  {!loading ? (
    <table className="min-w-full border border-slate-200 rounded-lg overflow-hidden">
      <thead className="bg-slate-100">
        <tr>
          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Sr No</th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">First Name</th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Last Name</th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Age</th>
          <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Email</th>
        </tr>
      </thead>

      <tbody className="divide-y divide-slate-200">
        {users.map((item, index) => (
          <tr
            key={item.id}
            className="hover:bg-slate-50 transition"
          >
            <td className="px-4 py-3 text-sm text-slate-600">
              {index + 1}
            </td>
            <td className="px-4 py-3 text-sm font-medium text-slate-800">
              {item.firstName}
            </td>
            <td className="px-4 py-3 text-sm text-slate-600">
              {item.lastName}
            </td>
            <td className="px-4 py-3 text-sm text-slate-600">
              {item.age}
            </td>
             <td className="px-4 py-3 text-sm text-slate-600">
              {item.email}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  ) : (
    <div className="py-10 text-center text-slate-500 text-lg font-medium">
      Data is loading...
    </div>
  )}
</div>

  )
}

export default Dashboard
