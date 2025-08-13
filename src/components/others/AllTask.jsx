import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = (e) => {
  const authData = useContext(AuthContext);
  return (
    <>
      <div id="allTask" className="bg-[#1c1c1c] p-5 mt-5 rounded h-50%">
        <div className="h-80% ">
          <div className="bg-cyan-800 mb-2 py-4 px-2 mt-5 rounded flex text-gray-300">
            <h2 className="w-1/5 bg-black text-center text-lg font-medium">Employee Name</h2>
            <h2 className="w-1/5 bg-black text-center text-lg font-medium">New Task</h2>
            <h2 className="w-1/5 bg-black text-center text-lg font-medium">Completed Task</h2>
            <h2 className="w-1/5 bg-black text-center text-lg font-medium">Active Task</h2>
            <h2 className="w-1/5 bg-black text-center text-lg font-medium">Failed Task</h2>
          </div>

          {authData.employees.map(function (ele, id) {
            return (
              <div
                key={ele.id}
                className="bg-cyan-800 mb-2 py-4 px-2 mt-5 rounded flex justify-between text-gray-300"
              >
                <h2 className="w-1/6 bg-black text-center text-lg font-medium ">{ele.name}</h2>
                <h3 className="w-1/6 bg-purple-600 text-center text-lg font-medium">
                  {ele.taskCounts.newtask}
                </h3>
                <h5 className="w-1/6 bg-green-600 text-center text-lg font-medium">
                  {ele.taskCounts.completed}
                </h5>
                <h5 className="w-1/6 bg-pink-600 text-center text-lg font-medium">
                  {ele.taskCounts.active}
                </h5>
                <h5 className="w-1/6 bg-red-600 text-center text-lg font-medium">
                  {ele.taskCounts.failed}
                </h5>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default AllTask;
