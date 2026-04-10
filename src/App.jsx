import React from 'react'
import { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [detail, setDetail] = useState('')
  const [task,setTask]=useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask=[...task]
    copyTask.push({title,detail})
    setTask(copyTask)
    setTitle('')
    setDetail('')
  }

  return (
    <div className='bg-black h-screen text-white lg:flex '>
      <form className='flex flex-col lg:w-1/2 items-start gap-4 p-10'
      onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <h1 className='text-3xl font-bold'>Add Notes</h1>
        <input 
        type="text" 
        placeholder='Enter Notes Heading' 
        className='px-5 py-2 border-2 font-medium w-1/2 rounded outline-none'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }
        }
        />
        <textarea
        type="text"
        placeholder='Enter Notes Description'
        className='px-5 h-32 py-2 border-2 rounded font-medium w-1/2 outline-none'
        value={detail}
        onChange={(e)=>{
          setDetail(e.target.value)
        }}
         />
         <button className='bg-white w-1/2 outline-none font-medium text-black px-5 py-2 rounded'>Add Notes</button>
      </form>
      <div className='lg:w-1/2 p-10 lg:border-l-2'>
        <h1 className='text-3xl font-bold'>Your Notes</h1>
          <div className='flex flex-wrap items-start gap-5 mt-5 h-full overflow-auto'>
            {task.map(function(elem,idx){
              return <div key={idx} className='h-52 p-4 w-40 rounded-2xl text-black bg-white'>
              <h3 className='leading-tight text-xl font-bold '>{elem.title}</h3>
              <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.detail}</p>
              </div>
            })}
         </div>
      </div>
    </div>
  )
}

export default App  