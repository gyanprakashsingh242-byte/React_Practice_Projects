import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Cards from './components/Cards'
const App = () => {

  const [userdata, setuserData] = useState([])

  const [page, setPage] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=15`)
    setuserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [page])

  let printUserData = <h3 className='text-grey-400 absolute top-1/2 left-1/2 -translate-x -translate-y-'>Loading</h3>

  if (userdata.length > 0) {
    printUserData = userdata.map((elem,idx) => {
      return <div key={idx}>
        <Cards elem={elem}/>
      </div>
    })
  }

  return (
    <div className='bg-black h-screen p-4 text-white'>
      
        <div className='flex flex-wrap gap-4 justify-center'>
           {printUserData} 
        </div>
        <div className='flex justify-center  gap-4 mt-4'>
          <button onClick={()=>{
            if(page>1)
            setPage(page-1)
            setuserData([])
          }}  className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-4 font-black'>
            Previous
          </button >
          <h4>Page{page}</h4>
          <button onClick={()=>{
            setuserData([])
            setPage(page+1)
          }} className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-4 font-black'>
            Next
          </button>
        </div>
    </div>
  )
}

export default App
