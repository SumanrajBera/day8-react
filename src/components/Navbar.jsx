import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='nav'>
      <p>Social</p> 

      <div className="links">
        <NavLink to="/" style={({isActive}) => ({opacity: isActive? 1 : 0.5 })}>Home</NavLink>
        <NavLink to="/myTeam" style={({isActive}) => ({opacity: isActive? 1 : 0.5 })} >My Team</NavLink>
      </div>
    </div>
  )
}

export default Navbar