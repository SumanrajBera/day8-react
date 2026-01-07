import React from 'react'

const Card = ({data}) => {
  return (
    <div className='card'>
      <img src={data.picture.large} alt="" />
      <p className='name'>{data.name.first} {data.name.last}</p>
      <p className='loc'><i className="ri-map-pin-user-fill"></i> {data.location.city}, {data.location.country}</p>
      <p className='email'><i className="ri-mail-fill"></i> {data.email}</p>
    </div>
  )
}

export default Card