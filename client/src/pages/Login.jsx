import React from 'react'

const Login = () => {
  return (
   <div className="flex items-center justify-center h-full bg-gray-100">
  <div className="w-full max-w-lg bg-white  p-8">
    <h1 className="text-2xl font-semibold text-gray-800 text-center mb-6">
      Login to your account
    </h1>

    <form className="flex flex-col gap-4">
      {/* Email */}
      <div className="flex flex-col gap-1 w-full">
        <label htmlFor="email" className="text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="email@gmail.com"
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Password */}
      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="text-sm font-medium text-gray-700">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="********"
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* User Type */}
      <div className="flex flex-col gap-1">
        <label htmlFor="userType" className="text-sm font-medium text-gray-700">
          User Type
        </label>
        <select
          id="userType"
          className="px-4 py-2 border border-gray-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          defaultValue=""
        >
          <option value="" disabled>
            Select User Type
          </option>
          <option value="admin">Admin</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
        </select>
      </div>

      {/* Button */}
      <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-200">
        Sign In
      </button>
    </form>

    {/* Footer Links */}
    <div className="flex justify-between items-center mt-4 text-sm">
      <a href="#" className="text-indigo-600 hover:underline">
        Forgot password?
      </a>
      <a href="#" className="text-indigo-600 hover:underline">
        Create account
      </a>
    </div>
  </div>
</div>

  )
}

export default Login
