import React, { useContext } from 'react'
import { AuthContext } from '../../Context/AuthProvider'

const AllTask = () => {

    const [userData,setUserData]= useContext(AuthContext)
    return (
        <div id="all-tasks" className="bg-gray-900 p-4 rounded-md w-full mt-4 h-auto text-white gap-4 flex flex-col">
            <div className="flex justify-between items-center bg-red-400 p-4 rounded-md">
                <h3 className="font-bold w-1/5 ">Employee Name</h3>
                <h3 className="font-semibold w-1/5">New Task</h3>
                <h3 className="font-medium w-1/5">Active Task</h3>
                <h3 className="font-medium w-1/5">Complete Task</h3>
                <h3 className="font-medium w-1/5">Failed Task</h3>

            </div>
            {userData.employees.map(function (elem, idx) {
                return <div key={idx} className="flex justify-between items-center  bg-transparent border-2 border-green-400 p-4 rounded-md">
                    <h2 className="font-bold w-1/5 ">{elem.firstName}</h2>
                    <h3 className="font-semibold w-1/5  text-blue-400">{elem.taskNumbers.newTask}</h3>
                    <h4 className="font-medium w-1/5  text-yellow-400">{elem.taskNumbers.active}</h4>
                    <h4 className="font-medium w-1/5  text-green-400">{elem.taskNumbers.completed}</h4>
                    <h4 className="font-medium w-1/5  text-red-400">{elem.taskNumbers.failed}</h4>

                </div>
            })}



        </div>
    )
}

export default AllTask
