import React from 'react'
import Header from '../Others/Header'
import CreateTask from '../Others/CreateTask'
import AllTask from '../Others/AllTask'
const AdminDashboard = ({ data, onLogout }) => {
  return (
    <div className="bg-[#212329] w-full h-fit p-8 ">
      <Header data={data} onLogout={onLogout} />
      <CreateTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard
