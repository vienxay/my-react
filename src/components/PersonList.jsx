import React from 'react'
import { useState } from 'react'
import "./PersonList.css"
import User from './User'
import { FaEye } from "react-icons/fa";//open
import { FaEyeSlash } from "react-icons/fa";//close

function PersonList({data, deleteUser}) {
  const [show, setShow] = useState(true)
  return (
    <div className='container'>
      <div className='header'>
        <h1 style={{color:"red", fontFamily:"Phetsarath OT"}}>ຈຳນວນປະຊາກອນ {data.length} ຄົນ</h1>
          <span onClick={() => setShow(!show)}>{show ? <FaEye size={30}/>: <FaEyeSlash size={30}/>}</span>
      </div>
      <ul>
        {show && data.map((item) => (
          <User key={item.id} item={item} deleteUser={deleteUser}/>
        ))}
      </ul>
    </div>
  )
}

export default PersonList