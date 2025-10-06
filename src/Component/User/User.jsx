import React from 'react'
import { useParams } from 'react-router-dom'

function User() {
  const { userId } = useParams(); // ✅ correct destructuring

  return (
    <div>User: {userId}</div>
  )
}

export default User;
