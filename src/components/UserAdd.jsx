import React, { useState } from 'react'

function UserAdd() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] =useState("");

  const PostAPi = async () => {
    const PostUrl =('http://localhost:3000/users')
    let respPost = await fetch(PostUrl, { method: 'Post', body: JSON.stringify({ firstName, lastName, email, age }) })
    respPost = await respPost.json()
    if(respPost){
      alert("api Updated")
    }
    console.log(respPost)
    
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">
            Add New User
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Fill the user details below
          </p>
        </div>

        {/* Form */}
        <div className="p-6">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* First Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                First Name
              </label>
              <input
                type="text"
                onChange={(e) =>setFirstName(e.target.value)}
                placeholder="Enter first name"
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Last Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Enter last name"
                onChange={(e) =>setLastName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Age
              </label>
              <input
                type="number"
                placeholder="Enter age"
                onChange={(e) =>setAge(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter email"
                onChange={(e) =>setEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>


            {/* Buttons */}
            <div className="md:col-span-2 flex justify-end gap-3 pt-4">
              <button
                type="button"
                className="px-6 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={PostAPi}
                className="px-6 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Add User
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default UserAdd
