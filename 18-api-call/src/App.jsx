import axios from 'axios';
import { useState } from 'react';
// Api call krke data lana hai
// two ways se kr skte hai
// 1. using fetch api
// 2. using axios
// fetch api is inbuilt in js jo browser provide krta hai 
// axios hume alag se install krna pdta hai ye ek library hai jo api call krne ke liye use hoti hai


const App = () => {

  // 1. using fetch api
// async function getData() {
//   const response =await fetch('https://jsonplaceholder.typicode.com/todos/1')

//   console.log(response);
// }

// 2. using axios
// const getData = async () => {
//   const {data} = await axios.get('https://jsonplaceholder.typicode.com/todos/1')
//   console.log(data);
// }
const [data, setData] = useState([])
const getData = async () => {
  
  const response = await axios.get('https://picsum.photos/v2/list')
  setData(response.data)
}
  return (
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
        {data.map((elem ,idx)=>{
          return <h3>
            Hello ,{elem.author} {idx}
          </h3>
        })}
      </div>
    </div>
  )
}

export default App

