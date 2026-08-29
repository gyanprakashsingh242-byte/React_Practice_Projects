import React, { useEffect, useState } from 'react'

const App = () => {
  const [num, setnum] = useState(0)
  const [num2, setnum2] = useState(10)
  useEffect(() => {
    console.log('Component mounted')
  },[num])
  return (
    <div>
      <h1>value of num1 is {num}</h1>
      <h2>value of num2 is {num2}</h2>
      <button onMouseEnter={()=>{
        setnum(num+1)
        

      }}
      onMouseLeave={()=>{
        setnum2(num2+10)
      }}
      >
        Click Me
      </button>
    </div>
  )
}

export default App

