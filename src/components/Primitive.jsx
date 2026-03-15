import React, { useState } from 'react'

const Primitive = () => {
  const [count, setCount] = useState(0)

  const handleIncrease = () => setCount(prev => prev + 1)
  const handleDecrease = () => setCount(prev => prev - 1)
  const handleReset = () => setCount(0)

  const [isOnline, setIsOnline] = useState(true)
  const handleToggleStatus = () => setIsOnline(prev => !prev)

  return (
    <div className='bg-yellow-300 gap-6 p-10 min-h-screen flex flex-col items-center justify-center'>
      <div className='flex flex-col items-center gap-3'>
        <h1 className='text-2xl font-bold'>Counter (Primitive)</h1>
        <p className='text-xl'>Count: {count}</p>
        <div className='flex gap-2'>
          <button
            className='bg-green-600 rounded text-white px-3 py-1'
            onClick={handleIncrease}
          >
            Increase
          </button>
          <button
            className='bg-red-600 rounded text-white px-3 py-1'
            onClick={handleDecrease}
          >
            Decrease
          </button>
          <button
            className='bg-gray-800 rounded text-white px-3 py-1'
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      <div className='flex flex-col items-center gap-3 mt-8'>
        <h2 className='text-2xl font-bold'>Status (Primitive)</h2>
        <p className='text-xl'>
          Status:{' '}
          <span className={isOnline ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
            {isOnline ? 'Online' : 'Offline'}
          </span>
        </p>
        <button
          className='bg-blue-600 rounded text-white px-3 py-1'
          onClick={handleToggleStatus}
        >
          Toggle Status
        </button>
      </div>
    </div>
  )
}

export default Primitive