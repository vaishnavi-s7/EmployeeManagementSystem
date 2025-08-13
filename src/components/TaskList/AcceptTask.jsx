import React from "react";

const AcceptTask = ({data}) => {
  // console.log(data.taskTitle)
  // console.log(data.taskDescription)
  return (
    <div className="h-full">
      <div className="flex-shrink-0 h-full w-[300px] bg-pink-600 rounded-xl p-5">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 text-sm px-3 py-1 rounded-sm">{data.category}</h3>
          <h4 className="text-sm">{data.taskDate}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
        <p className="text-sm mt-3">
          {data.taskDescription}
        </p>
        <div className="flex justify-between mt-4">
          <button className="bg-green-600 py-1 px-2 text-sm">
            Mark as Completed
          </button>
          <button className="bg-red-600 py-1 px-2 text-sm">
            Mark as Failed
          </button>
        </div>
      </div>
    </div>
  );
};

export default AcceptTask;
