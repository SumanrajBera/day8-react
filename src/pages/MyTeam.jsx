import React, { useContext } from 'react'
import { AllUserContext } from '../context/AllPeople'
import Card from '../components/Card'


const MyTeam = () => {
  let { friends } = useContext(AllUserContext)
  return (
    <div className='myTeam'>
      {
        friends.length === 0 ? <h1>No Friends to show</h1> : friends.map((el) => {
          return <Card data={el} />
        })
      }
    </div>
  )
}

export default MyTeam