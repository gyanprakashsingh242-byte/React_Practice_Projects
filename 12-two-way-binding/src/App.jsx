import React, { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('Aman')
  const SubmitHandler = (e) =>{
    e.preventDefault();// This will prevent the page from reloading or any kimd of default behaviour
    console.log("Form Submitted by ", title);
    setTitle('')
  }

  

  return (
    <div>
      <form onSubmit={SubmitHandler}>
        <input 
        type="text" 
        placeholder='Enter Your Name'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App

