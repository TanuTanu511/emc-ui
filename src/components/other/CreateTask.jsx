import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

function CreateTask() {
  const [title, setTaskTitle] = useState("");
  const [description, setTaskDescription] = useState("");
  const [date, setTaskDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const [newTask, setNewTask] = useState({});
  const [userData , setUserData] = useContext(AuthContext);

  const submitHandler = (e) => {
    e.preventDefault();

    setNewTask({
      title,
      description,
      date,
      category,
      active: false,
      newTask: true,
      failed: false,
      completed: false,
    });

    const data = userData;

    data.forEach((elem) => {
      if (assignTo == elem.firstname) {
        elem.tasks.push(newTask);
        elem.taskCount.newTask = elem.taskCount.newTask + 1;
      }
    });

    setUserData(data);
    console.log(data);

    setTaskTitle('');
    setTaskDate('');
    setAssignTo('');
    setCategory('');
    setTaskDescription('');
  };
  return (
    <div className="bg-[#1c1c1c] p-5 mt-7 rounded">
      <form
        className="flex flex-nowrap justify-between items-start w-full"
        onSubmit={submitHandler}
      >
        <div className="w-1/2">
          <div>
            <h3 className="text-sm text-gray-300 mb-2">Task Title</h3>
            <input
              value={title}
              onChange={(e) => {
                setTaskTitle(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-3"
              type="text"
              placeholder="Enter the task"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-2">Date</h3>
            <input
              value={date}
              onChange={(e) => {
                setTaskDate(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-3"
              type="date"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-2">Asign to</h3>
            <input
              value={assignTo}
              onChange={(e) => {
                setAssignTo(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-3"
              type="text"
              placeholder="Employee name"
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-2">Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] mb-3"
              type="text"
              placeholder="Design, Dev etc."
            />
          </div>
        </div>
        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-2">Description</h3>
          <textarea
            value={description}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className="w-full h-44 px-3 py-3 rounded outline-none bg-transparent border-[1px] text-sm border-gray-400"
            name=""
            id=""
            cols="30"
            rows="5"
          ></textarea>
          <button className="w-full bg-emerald-500 py-3 hover:bg-emerald-600 text-sm rounded mt-4">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateTask;
