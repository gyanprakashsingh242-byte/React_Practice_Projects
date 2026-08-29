import React, { useState } from 'react'

const App = () => {
  const [num, setnum] = useState({user: ' Rishi', age: 25 })

  const btnClicked = () => {
    
    setnum(prev=>({...prev, age: 32}))
  } 
  return (
    <div>
      <h1>{num.user},{num.age}</h1>
      <h1>{num.user}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App

