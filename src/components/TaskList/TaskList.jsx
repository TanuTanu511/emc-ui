import React from 'react';
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';

function TaskList({data}) {
    return ( 
        <div id="taskList" className='overflow-x-auto h-[50%] gap-5  flex-nowrap w-full mt-10 flex justify-start items-center py-3'>
           {data.tasks.map((ele , idx) => {
            if(ele.active){
                return <AcceptTask key={idx} data={ele}/>
            }
            if(ele.completed){
                return <CompleteTask key={idx} data={ele}/>
            }
            if(ele.failed){
                return <FailedTask key={idx} data={ele}/>
            }
             if(ele.newTask){
                return <NewTask key={idx} data={ele}/>
            }
           })}

        </div>
     );
}

export default TaskList;