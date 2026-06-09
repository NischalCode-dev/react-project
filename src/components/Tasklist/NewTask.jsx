import React from 'react'

const NewTask = ({data, onAccept}) => {
  return (
    <div className="bg-blue-400 w-80 h-full rounded-xl shrink-0 p-5 text-white">
        <div className="flex items-center justify-between ">
            <h2 className='bg-green-600 font-semibold text-white p-2 w-fit rounded-xl'>{data.category}</h2>
            <h3>{data.taskDate}</h3>
        </div>
        <h3 className='font-bold text-lg mt-2'>{data.taskTitle}</h3>
        <p className='text-sm mt-2'>{data.taskDescription}</p>
        <div className='mt-4'>
          <button type='button' onClick={onAccept} className='bg-green-400 rounded-2xl text-sm w-full hover:cursor-pointer'>Accept Task</button>
        </div>
    </div>
  )
}

export default NewTask
