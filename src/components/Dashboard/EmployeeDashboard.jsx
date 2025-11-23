import React from 'react';
import Header from '../other/Header';
import NumofTasks from '../other/NumofTasks';
import TaskList from '../TaskList/TaskList';

function EmployeeDashboard(props) {
    return ( 
        <>
        <div className='p-10 bg-[#1C1C1C] h-screen'>
            <Header changeUser={props.changeUser} data={props.data}/>
            <NumofTasks data={props.data}/>
            <TaskList data={props.data}/>
        </div>
        </>
    );
}

export default EmployeeDashboard;