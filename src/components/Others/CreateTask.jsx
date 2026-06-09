import React, { useContext, useState } from 'react'
import { AuthContext } from '../../Context/AuthProvider'


const CreateTask = () => {

  const [userData,setUserData] =useContext(AuthContext)

  const [taskTitle, setTitle] = useState('')
  const [taskDescription, setDescription] = useState('')
  const [taskDate, setDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

 
  const SubmitHandler = (e) => {
    e.preventDefault();
 
    const newTask = {
      taskTitle: taskTitle,
      taskDate: taskDate,
      assignTo: assignTo,
      taskDescription: taskDescription,
      category: category,
      active: false,
      newTask: true,
      failed: false,
      completed: false
    }

    const updatedEmployees = userData.employees.map(elem => {
      if (assignTo.toLowerCase() === elem.firstName.toLowerCase()) {
        return {
          ...elem,
          tasks: [...elem.tasks, newTask],
          taskNumbers: {
            ...elem.taskNumbers,
            newTask: elem.taskNumbers.newTask + 1
          }
        }
      }
      return elem
    })

    // Update context
    setUserData({ ...userData, employees: updatedEmployees })

    // Save to localStorage
    localStorage.setItem('employees', JSON.stringify(updatedEmployees))

    console.log('Task created successfully', newTask)
    console.log('Updated employees:', updatedEmployees)

    setTitle('')
    setDate("")
    setDescription('')
    setAssignTo('')
    setCategory('')
  }

  return (
    <div>
      <div>
        <div className='bg-gray-900 p-4 rounded-md w-full mt-4'>

          <form onSubmit={(e) => {
            SubmitHandler(e);
          }
          } className='flex w-full flex-nowrap justify-between gap-10'>

            <div className='w-1/3'>
              <div className='flex flex-col'>
                <h3 className='text-white'>Task Title</h3>
                <input value={taskTitle}
                onChange={(e)=>
                  setTitle(e.target.value)
                }
                type="text" placeholder='Enter Title' className='p-2 border-2 border-gray-600 outline-none transparent rounded-md w-full mb-4 text-white bg-[#212329]'
                 />
              </div>
              <div className='flex flex-col'>
                <h3 className='text-white'>Select Date</h3>
                <input value={taskDate}
                onChange={(e)=>
                  setDate(e.target.value)
                }
                 type="date" placeholder='Select Date' className='p-2 border-2 border-gray-600 outline-none transparent rounded-md w-full mb-4 text-white bg-[#212329]' />
              </div>
              <div className='flex flex-col'>
                <h3 className='text-white'>Assign To</h3>
                <input value={assignTo}
                onChange={(e)=>
                  setAssignTo(e.target.value)
                }
                type="text" placeholder='Enter Employee Name' className='p-2 border-2 border-gray-600 outline-none transparent rounded-md w-full mb-4 text-white bg-[#212329]' />
              </div>
              <div className='flex flex-col'>
                <h3 className='text-white'>Category</h3>
                <input value={category}
                onChange={(e)=>
                  setCategory(e.target.value)
                }
                type="text" placeholder='Enter Category' className='p-2 border-2 border-gray-600 outline-none transparent rounded-md w-full mb-4 text-white bg-[#212329]' />
              </div>
            </div>
            <div className='w-1/3 mr-7'>
              <h3 className='text-white'>Description</h3>
              <textarea value={taskDescription}
                onChange={(e)=>
                  setDescription(e.target.value)
                }
              placeholder='Enter Task Description' className='h-50 p-2 border-2 border-gray-600 outline-none transparent rounded-md w-full  text-white bg-[#212329]' />
              <button type='submit' className='bg-green-700 text-white p-2 rounded-xl  cursor-pointer w-100 h-10 mt-3 hover:bg-green-600'>Create Task</button>

            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateTask
