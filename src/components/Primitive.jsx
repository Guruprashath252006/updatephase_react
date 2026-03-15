import React, { useState } from 'react'

const Primitive = () => {
  const [count, setCount] = useState(0)

  const handleIncrease = () => setCount(prev => prev + 1)
  const handleDecrease = () => setCount(prev => prev - 1)
  const handleReset = () => setCount(0)

  const [isOnline, setIsOnline] = useState(true)
  const handleToggleStatus = () => setIsOnline(prev => !prev)

  const [text, setText] = useState('')

  const [isDarkMode, setIsDarkMode] = useState(false)
  const handleToggleMode = () => setIsDarkMode(prev => !prev)

  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const handleLoginToggle = () => setIsLoggedIn(prev => !prev)

  const [name, setName] = useState('Alice')
  const handleUpdateName = () => setName('Bob')

  return (
    <div className={`${isDarkMode ? 'bg-gray-800 text-white' : 'bg-yellow-300 text-black'} gap-6 p-10 min-h-screen flex flex-col items-center justify-center`}>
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

      <div className='flex flex-col items-center gap-3 mt-8'>
        <h2 className='text-2xl font-bold'>Text Input Live</h2>
        <input 
          type="text" 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          className='border p-2 text-black' 
        />
        <p className='text-xl'>Typed Value: {text}</p>
      </div>

      <div className='flex flex-col items-center gap-3 mt-8'>
        <h2 className='text-2xl font-bold'>Toggle Mode</h2>
        <p className='text-xl'>Current Mode: {isDarkMode ? 'Dark Mode' : 'Light Mode'}</p>
        <button className='bg-indigo-600 rounded text-white px-3 py-1' onClick={handleToggleMode}>
          Toggle to {isDarkMode ? 'Light' : 'Dark'} Mode
        </button>
      </div>

      <div className='flex flex-col items-center gap-3 mt-8'>
        <h2 className='text-2xl font-bold'>Login Status</h2>
        <p className='text-xl'>{isLoggedIn ? 'Welcome User' : 'Please Login'}</p>
        <button className='bg-purple-600 rounded text-white px-3 py-1' onClick={handleLoginToggle}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>

      <div className='flex flex-col items-center gap-3 mt-8'>
        <h2 className='text-2xl font-bold'>Update Name</h2>
        <p className='text-xl'>Name: {name}</p>
        <button className='bg-teal-600 rounded text-white px-3 py-1' onClick={handleUpdateName}>
          Change Name
        </button>
      </div>
    </div>
  )
}

export default Primitive