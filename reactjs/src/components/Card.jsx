import React from 'react'

const Card = ({user}) => {
  return (
    <div>
      <div className="card">
        <h1>{user}</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis, inventore.</p>
        <button>View Profile</button>
      </div>
    </div>
  )
}

export default Card
