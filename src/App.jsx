import React, { useContext, useEffect } from 'react'

import Navbar from "./components/Navbar"
import Home from './pages/Home'
import MyTeam from './pages/MyTeam'
import { AllUserContext } from './context/AllPeople'
import axios from "axios"
import { Routes, Route } from 'react-router-dom'


const App = () => {
  const { setAllUsers } = useContext(AllUserContext)

  async function getData() {
    let fetchedData = await axios.get("https://randomuser.me/api?results=20")
    console.log(fetchedData.data.results)
    setAllUsers(fetchedData.data.results)
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <Navbar />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/myTeam" element={<MyTeam />} />
      </Routes>
    </>
  )
}

export default App