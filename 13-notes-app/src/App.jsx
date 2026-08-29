import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  
  const [title, settitle] = useState("")
  const [details, setdetails] = useState("")

  const [tasks, settasks] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();

    const copyTasks = [...tasks];
    copyTasks.push({
      title: title,
      details: details
    })
    settasks(copyTasks);

    settitle("");
    setdetails("");
  }

  const DeleteNote=(idx)=>{
    const copyTasks=[...tasks];
    console.log(copyTasks[idx]);
    copyTasks.splice(idx,1);
    settasks(copyTasks);
    
    
  }

  return (
    <div className='h-screen lg:flex bg-black text-white  p-10'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex gap-4 lg:w-1/2  p-10  items-start flex-col  ' >
      
        <h1 className='text-4xl font-bold'>Add Notes</h1>

        {/* Pehla input for heading */}
         <input 
        type="text" 
        placeholder='Enter Notes Heading'
        className='px-5 w-full  py-2 border-2 font-medium outline-none rounded' 
        value={title}
        onChange={(e)=>{
          settitle(e.target.value);
        }}
        />

        {/* DEtail wala input */}

        <textarea 
        type="text" 
        placeholder='Write Details' 
        className='px-5 py-2  w-full h-32 border-2 font-medium outline-none rounded' 
        value={details}
        onChange={(e)=>{
          
          setdetails(e.target.value);
        }}
        />

        <button className='bg-white active:scale-95 w-full outline-none font-medium  text-black px-5 py-2 rounded'>Add note</button>
       
       
      
      </form>
      <div className=' lg:w-1/2 lg:border-l  p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start gap-5 mt-5 overflow-auto h-full'>
        {tasks.map((elem , idx)=>{
          return <div key={idx} className='flex justify-between flex-col items-start  relative h-52 w-40 rounded-xl bg-cover text-black py-8 px-4 bg-[url("https://icon2.cleanpng.com/lnd/20240704/klu/a7jj77lel.webp")] '>
           <div>
            <h3 className='leading-tight text=xl font-bold'>{elem.title}</h3>
            <p className='leading-tight mt-2 text-xs font-medium text-gray-500'>{elem.details}</p>
          </div>
          <button onClick={()=>{
            DeleteNote(idx)
          }} className='w-full bg-red-400 cursor-pointer active:scale-95 p-1 rounded font-bold text-xs text-white'>Delete</button>
          </div>
          
        })}
        </div>
      </div>
    </div>
  )
}

export default App

