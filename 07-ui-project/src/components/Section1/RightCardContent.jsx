import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCardContent = (props) => {
  return (
    <div>
      <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between '>
        <h2 className='bg-white text-xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>{props.id+1}</h2>
        <div >
            <p className='text-xl text-shadow-2xs text-white leading-relaxed mb-14'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Exercitationem quos enim atque officiis, suscipit nobis..</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}} className=' text-white font-mideum px-8 py-2 rounded-full text-lg'>{props.tag}</button>
                <button className='bg-blue-600 text-white font-semibold px-3 py-2 rounded-full'><ArrowRight /></button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default RightCardContent
