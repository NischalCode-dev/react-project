import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const Tasklist = ({ data, onStatusChange }) => {
    return (
        <div id='tasklist' className=" w-full h-[54%] overflow-x-auto p-3 mt-8 flex items-center justify-start gap-4">
            {data?.tasks?.map((elem, idx) => {
                if(elem.active){
                    return <AcceptTask key={idx} data={elem} onStatusChange={(status) => onStatusChange(idx, status)} />
                }
                if(elem.newTask){
                    return <NewTask key={idx} data={elem} onAccept={() => onStatusChange(idx, 'accepted')} />
                }
                 if(elem.completed){
                    return <CompleteTask key={idx} data={elem} />
                }
                 if(elem.failed){
                    return <FailedTask key={idx} data={elem} />
                }
            })}

        </div>
    )
}

export default Tasklist
