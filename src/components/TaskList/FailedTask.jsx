import React from "react";

function FailedTask({data}) {
  return (
    <div className="flex-shrink-0 h-full w-[350px] bg-[#EEE6CA] rounded-xl p-5">
      <div className="flex justify-between items-center">
        <h2 className="bg-[#896C6C]  text-[#fff] px-3 py-1 text-sm rounded">{data.category}</h2>
        <h3 className="text-[#000] text-sm">{data.date}</h3>
      </div>
      <h2 className="text-[#000] text-2xl font-semibold mt-5">{data.title}</h2>
      <p className="text-sm mt-3 text-[#000]">{data.description}</p>
      <div className="flex justify-between mt-4">
        <button className="bg-[#896C6C] px-2 py-1 text-sm rounded">Mark as Completed</button>
        <button className="bg-[#896C6C] px-2 py-1 text-sm rounded">Mark as failed</button>
      </div>
    </div>
  );
}

export default FailedTask;
