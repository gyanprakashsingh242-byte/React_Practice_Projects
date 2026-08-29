import React from 'react'
import { ArrowUpRight } from 'lucide-react';
import RightCarrd from './RightCarrd';



const RightContent = (props) => {
  return (
    <div id='right'  className='h-full rounded-4xl overflow-x-auto flex flex-nowrap gap-10 w-2/3 p-8'>
       {props.users.map(function(elem,idx){
        return <RightCarrd key={idx} id={idx} color={elem.color} img={elem.img} tag={elem.tag}/>
       })}
    </div>
  )
}

export default RightContent
