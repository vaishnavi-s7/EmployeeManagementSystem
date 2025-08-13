import React from 'react'

const CompleteTask = ({data}) => {
  // console.log(data.taskTitle)
  // console.log(data.taskDescription)
  // console.log(data.category)
  // console.log(data.taskDate)
  return (
    <div className='h-full'>
        <div className="flex-shrink-0 h-full w-[300px] bg-orange-400 rounded-xl p-5">
        <div className="flex justify-between items-center">
            <h3 className="bg-red-600 text-sm px-3 py-1 rounded-sm">{data.category}</h3>
            <h4 className="text-sm">{data.taskDate}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
        <p className="text-sm mt-3">{data.taskDescription}</p>
        <div className='mt-8'>
            <button className='w-full px-1 py-1.5 bg-emerald-700'>Completed</button>
        </div>
      </div>
    </div>
  )
}

export default CompleteTask