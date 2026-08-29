import React from 'react'

const card = (props) => {
    console.log(props);
  return (
   <div className="card">
        <img src={props.img} alt="" />
        <h1>{props.user}</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tenetur minus ipsa fugiat voluptates itaque id officiis reiciendis aperiam, earum maiores accusantium asperiores et voluptate quidem dolorum quam sed nesciunt illum.</p>
        <button>View Profile</button>
      </div>
  )
}

export default card
