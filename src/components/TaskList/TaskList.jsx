import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const TaskList = ({data}) => {
  return (
    <div id="tasklist" className="flex flex-nowrap overflow-x-auto items-center justify-start gap-5 h-[55%] py-5 w-full mt-10">
      {data.tasks.map((ele,id)=>{
        if(ele.newtask){
          return <NewTask  key={id} data={ele}/>
        }
        if(ele.active){
          return <AcceptTask key={id} data={ele}/>
        }
        if(ele.completed){
          return <CompleteTask  key={id} data={ele}/>
        }
        if(ele.failed){
          return <FailedTask  key={id} data={ele}/>
        }
      })}
    </div>
  );
};

export default TaskList;
