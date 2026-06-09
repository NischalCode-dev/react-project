import React from 'react'

const AcceptTask = ({data, onStatusChange}) => {
  return (
     <div className="bg-amber-400 w-80 h-full rounded-xl shrink-0 p-5 text-white">
        <div className="flex items-center justify-between ">
            <h2 className='bg-red-600 font-semibold text-white p-2 w-fit rounded-xl'>{data.category}</h2>
            <h3>{data.taskDate}</h3>
        </div>
        <h3 className='font-bold text-lg mt-2'>{data.taskTitle}</h3>
        <p className='text-sm mt-2'>{data.taskDescription}</p>
        <div className='flex justify-between mt-4 items-center'>
            <button type='button' onClick={() => onStatusChange('completed')} className='bg-green-400 py-1 px-2 text-sm rounded-2xl hover:cursor-pointer'>Mark as Completed</button>
            <button type='button' onClick={() => onStatusChange('failed')} className='bg-red-400 py-1 px-2 text-sm rounded-2xl hover:cursor-pointer'>Mark as Failed</button>
        </div>
    </div>
  )
}

export default AcceptTask
