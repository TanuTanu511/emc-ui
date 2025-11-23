import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

function AllTasks() {
  const [userData , setUserData] = useContext(AuthContext);
  return (
    <div className="p-5 bg-[#1c1c1c] mt-5 h-48">
      <div
        className="flex justify-between bg-[#A3B087] mb-2 rounded py-2 px-3"
      >
        <h3 className="text-lg font-medium w-1/5 text-[#435663] text-black">Employee Name</h3>
        <h3 className="text-lg font-medium w-1/5 text-[#313647] text-black">New Task</h3>
        <h3 className="text-lg font-medium w-1/5 text-[#435663] text-black">Active Task</h3>
        <h3 className="text-lg font-medium w-1/5 text-[#313647] text-black">Completed</h3>
        <h3 className="text-lg font-medium w-1/5 text-[#313647] text-black">Failed</h3>
      </div>
      <div>
        {userData.map((elem) => {
          return (
            <div
              className="flex justify-between bg-[#F5EFE6] mb-2 rounded py-2 px-3">
              <h3 className="text-lg font-medium w-1/5 text-[#435663] text-black">{elem.firstname}</h3>
              <h3 className="text-lg font-medium w-1/5 text-[#313647] text-black">{elem.taskCount.newTasks}</h3>
              <h3 className="text-lg font-medium w-1/5 text-[#435663] text-black">{elem.taskCount.activeTasks}</h3>
              <h3 className="text-lg font-medium w-1/5 text-[#313647] text-black">{elem.taskCount.completedTasks}</h3>
              <h3 className="text-lg font-medium w-1/5 text-red-400 text-black">{elem.taskCount.failedTasks}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AllTasks;
