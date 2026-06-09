import React, { useContext } from 'react'
import Header from '../Others/Header'
import Tasknumber from '../Others/Tasknumber'
import Tasklist from '../Tasklist/Tasklist'
import { AuthContext } from '../../Context/AuthProvider'

const Employeedashboard = ({ data, onLogout }) => {
  const [userData, setUserData] = useContext(AuthContext)
  const currentEmployee = userData.employees.find(emp => emp.email === data?.email) || data

  const handleTaskStatusChange = (taskIndex, status) => {
    if (!data?.email) return

    const updatedEmployees = userData.employees.map(emp => {
      if (emp.email !== data.email) return emp

      const currentTask = emp.tasks[taskIndex]
      if (!currentTask) return emp

      const updatedTasks = emp.tasks.map((task, idx) => {
        if (idx !== taskIndex) return task
        const isAccepted = status === 'accepted'
        return {
          ...task,
          active: isAccepted ? true : false,
          newTask: isAccepted ? false : false,
          completed: status === 'completed',
          failed: status === 'failed',
        }
      })

      const updatedTaskNumbers = {
        ...emp.taskNumbers,
        active: emp.taskNumbers.active + (status === 'accepted' ? 1 : 0) - (status !== 'accepted' && currentTask.active ? 1 : 0),
        newTask: emp.taskNumbers.newTask - (status === 'accepted' && currentTask.newTask ? 1 : 0) - (status !== 'accepted' && currentTask.newTask ? 1 : 0),
        completed: emp.taskNumbers.completed + (status === 'completed' ? 1 : 0),
        failed: emp.taskNumbers.failed + (status === 'failed' ? 1 : 0),
      }

      return {
        ...emp,
        tasks: updatedTasks,
        taskNumbers: updatedTaskNumbers,
      }
    })

    setUserData({ ...userData, employees: updatedEmployees })
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))

    const storedUser = JSON.parse(localStorage.getItem('loggedInUser'))
    if (storedUser?.email === data.email) {
      const updatedEmployee = updatedEmployees.find(emp => emp.email === data.email)
      localStorage.setItem('loggedInUser', JSON.stringify({ ...storedUser, ...updatedEmployee }))
    }
  }

  return (
    <div className="bg-[#212329] w-full h-screen p-8">
      <Header data={currentEmployee} onLogout={onLogout} />
      <Tasknumber data={currentEmployee} />
      <Tasklist data={currentEmployee} onStatusChange={handleTaskStatusChange} />
    </div>
  )
}

export default Employeedashboard
