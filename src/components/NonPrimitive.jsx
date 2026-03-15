import React, { useState } from 'react'

const NonPrimitive = () => {
  const [user, setUser] = useState({
    name: 'John',
    age: 25,
  })

  const handleUpdateName = () => {
    setUser(prevUser => ({
      ...prevUser,
      name: 'Sudhan',
    }))
  }

  return (
    <div className='bg-green-500 min-h-screen text-white p-10 flex justify-center items-center flex-col gap-4'>
      <h1 className='text-2xl font-bold'>User Details (Object)</h1>
      <p className='text-lg'>Name: {user.name}</p>
      <p className='text-lg'>Age: {user.age}</p>
      <button
        onClick={handleUpdateName}
        className='bg-black px-4 py-2 text-white rounded'
      >
        Update Name
      </button>
    </div>
  )
}

export default NonPrimitive