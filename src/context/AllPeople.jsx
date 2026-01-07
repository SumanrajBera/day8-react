import React, { useEffect, useState } from 'react'
import { createContext } from 'react'

export const AllUserContext = createContext() 

const AllPeople = (props) => {
  const [allUsers, setAllUsers] = useState([{name:{first: "Harry", last: "Potter"}, location:{city:"Hogwarts", country: "America"}, picture:{large:"https://upload.wikimedia.org/wikipedia/en/thumb/d/d7/Harry_Potter_character_poster.jpg/250px-Harry_Potter_character_poster.jpg"}, email: "potterHarry@hogwarts.com"}, {name:{first:"Ron", last: "Weasley"}, location:{city:"Hogwarts", country: "America"}, picture:{large:"https://imgix.bustle.com/rehost/2016/9/13/556a0b44-17b5-429c-8954-2dc926bfbc70.jpg?w=248&h=186&fit=crop&crop=faces&dpr=2"}, email: "weaselyRon@hogwarts.com"}])
  
  const [friends, setFriends] = useState([])

  useEffect(() => {
    let newFriends = allUsers.filter((el, idx) => {
        return idx % 2 === 0
    })

    setFriends(newFriends)
  }, [allUsers])

  return (
    <AllUserContext.Provider value={{allUsers, setAllUsers, friends}}>
        {props.children}
    </AllUserContext.Provider>
  )
}

export default AllPeople