import React from 'react'

const App = () => {

  const SubmitHandler = (e) =>{
    e.preventDefault();// This will prevent the page from reloading or any kimd of default behaviour
    console.log("Form Submitted");
  }

  return (
    <div>
      <form onSubmit={SubmitHandler}>
        <input type="text" placeholder='Enter Your Name'/>
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App

