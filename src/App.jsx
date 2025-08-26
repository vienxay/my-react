
import './App.css'
import { useState, useEffect } from 'react'
import Header from './components/Header'
import PersonList from './components/PersonList'
import AddForm from './components/AddForm'

function App() {
  const [data, setData] = useState([
    // {id:1, name: "vien", gender:"ຊາຍ"},
    // {id:2, name: "back", gender:"ຊາຍ"},
    // {id:3, name: "somesee", gender:"ຍິງ"},
    // {id:4, name: "ploy", gender:"ຍິງ"},
  ])

  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light")

function deleteUser(id) {
  const result = data.filter((user) => user.id!==id)
  setData(result)
}   

useEffect (() => {
  localStorage.setItem("mode",theme)
},[theme])
  return (
    <div className={theme}>
    <div className='app'>
      <Header title="My Application" theme={theme} setTheme={setTheme}/>
      <main>
        <AddForm data={data} setData={setData}/>
        <PersonList data={data} deleteUser={deleteUser}/>
      </main>
    </div>
    </div>
  )
}

export default App
