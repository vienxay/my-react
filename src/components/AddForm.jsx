import React, { useState } from 'react'
import "./AddForm.css"
import { IoIosSave } from "react-icons/io";

function AddForm(props) {
  const [name, setName] = useState("")
  const [gender, setGender] = useState("ຊາຍ")

  const {data, setData} = props

function saveData(e) {
  e.preventDefault()
  const person = {
    id:Math.floor(Math.random()*1000),
    name:name,
    gender:gender
  }
  console.log(person)
  setData([...data,person])
  setName("")
  setGender("ຊາຍ")
}
  return (
    <section className='container'>
        <form onSubmit={saveData}>
            <label>ຊື່ປະຊາກອນ</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
                <select value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option >ຊາຍ</option>
                    <option >ຍິງ</option>
                </select>
                <span onClick={saveData} type='submit' className='btn-save' disabled={name.trim() === ""}><IoIosSave size={30}/></span>
        </form>
    </section>
  )
}

export default AddForm