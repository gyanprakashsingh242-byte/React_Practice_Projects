import React, { useState, useSyncExternalStore } from 'react'

const App = () => {
  // var a = 20;

 
  // var changeA = () => {
  //   a = 30;
  //   console.log(a);
  // }
  const [a, setA] = useState(20);
  const [user, setUser] = useState("John Doe");
  const changeA = () => {
    setA(a + 1);
    setUser("Jane Smith");
    console.log(a);
  }
  const ChangeB = () => {
    setA(a - 1);
    setUser("John Doe");
    console.log(a);
  }
  return (
    <div>
      <h1>A value of a is {a} <br /> A name of user is {user}
      </h1>
      <button onClick={changeA}>Increase</button>
      <button onClick={ChangeB}>Decrease</button>
    </div>
  )
}

export default App


