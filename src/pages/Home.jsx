import React, { useContext } from 'react'
import { AllUserContext } from '../context/AllPeople'

import Card from '../components/Card'

const Home = () => {
  let {allUsers} = useContext(AllUserContext)
  return (
    <div className='home'>
      {
        allUsers.length === 0? <h1>Couldn't fetch employees</h1> : allUsers.map((el) => {
          return <Card data={el} />
        })
      }
    </div>
  )
}

export default Home