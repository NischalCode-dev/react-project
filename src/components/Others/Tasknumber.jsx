import React from 'react'

const Tasknumber = ({ data }) => {
  return (
    <div className="flex screen justify-between gap-5 mt-10">
        <div className="bg-amber-700 w-[45%] h-32 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-white">{data.taskNumbers.newTask}</h2>
            <h3 className="text-white font-semibold">New Tasks</h3>
        </div>
        <div className="bg-blue-700 w-[45%] h-32 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-white">{data.taskNumbers.completed}</h2>
            <h3 className="text-white font-semibold">Completed Tasks</h3>
        </div>
        <div className="bg-green-700 w-[45%] h-32 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-white">{data.taskNumbers.active}</h2>
            <h3 className="text-white font-semibold">Active Tasks</h3>
        </div>
        <div className="bg-red-700 w-[45%] h-32 rounded-lg p-4">
            <h2 className="text-2xl font-bold text-white">{data.taskNumbers.failed}</h2>
            <h3 className="text-white font-semibold">Failed Tasks</h3>
        </div>
      
    </div>
  )
}

export default Tasknumber
