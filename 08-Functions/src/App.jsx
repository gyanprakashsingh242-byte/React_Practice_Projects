import React from 'react'

const App = () => {

  const inputChanging = ()=>{
    console.log("User is typing");
  }
  return (
    <div>
     <input onChange={inputChanging } type="text" placeholder='Enter Name' />
    </div>
  )
}

export default App
