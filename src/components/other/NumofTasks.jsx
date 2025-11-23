import React from 'react';

function NumofTasks({data}) {
    return ( 
        <div className='flex justify-between mt-10 screen gap-6'>
            <div className='bg-[#FDFBD4] w-[45%] rounded-xl py-3 px-5'>
                <h2 className='font-md text-3xl text-black'>{data.taskCount.newTasks}</h2>
                <h3 className='font-md text-xl text-black'>New Task</h3>
            </div>
            <div className='bg-[#BDB96A] w-[45%] rounded-xl py-3 px-5'>
                <h2 className='font-md text-3xl text-black'>{data.taskCount.completedTasks}</h2>
                <h3 className='font-md text-xl text-black'>Completed</h3>
            </div>
            <div className='bg-[#C1BFFF] w-[45%] rounded-xl py-3 px-5'>
                <h2 className='font-md text-3xl text-black'>{data.taskCount.activeTasks}</h2>
                <h3 className='font-md text-xl text-black'>Accepted</h3>
            </div>
            <div className='bg-[#CF6DFD] w-[45%] rounded-xl py-3 px-5'>
                <h2 className='font-md text-3xl text-black'>{data.taskCount.failedTasks}</h2>
                <h3 className='font-md text-xl text-black'>Failed</h3>
            </div>
        </div>
     );
}

export default NumofTasks;