import React from 'react'

const Header = ({ onLogout, data }) => {
  const displayName = data?.firstName || data?.name || data?.email || 'User'

  return (
    <div className="flex items-end justify-between">
      <h1 className="text-xl text-gray-300">Hello <br></br><span className="text-green-500 font-semibold text-3xl">{displayName}👋</span></h1>
      <button onClick={onLogout} className="bg-red-500 hover:bg-red-600 text-white font-semibold p-2 rounded-lg mt-4 cursor-pointer transition duration-300 hover:scale-105 active:scale-95">Log Out</button>
    </div>
  )
}

export default Header
