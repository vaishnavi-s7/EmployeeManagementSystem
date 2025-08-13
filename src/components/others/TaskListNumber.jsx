import React from 'react'

function TaskListNumber({data}) {
  return (
    <div className='flex mt-10 justify-between gap-5'>
        <div className=' w-[45%] px-9 py-6 bg-blue-400 rounded-[2rem]'>
            <h2 className='text-3xl font-semibold'>{data.taskCounts.newtask}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className=' w-[45%] px-9 py-6 bg-green-400 rounded-[2rem]'>
            <h2 className='text-3xl font-semibold'>{data.taskCounts.completed}</h2>
            <h3 className='text-xl font-medium'>Completed Task</h3>
        </div>
        <div className=' w-[45%] px-9 py-6 bg-purple-400 rounded-[2rem]'>
            <h2 className='text-3xl font-semibold text-black'>{data.taskCounts.active}</h2>
            <h3 className='text-xl font-medium text-black'>Active Task</h3>
        </div>
        <div className=' w-[45%] px-9 py-6 bg-red-400 rounded-[2rem]'>
            <h2 className='text-3xl font-semibold'>{data.taskCounts.failed}</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumber