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

  const handleUpdateAge = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: 30,
    }))
  }

  const [employee, setEmployee] = useState({
    name: 'Smith',
    role: 'Developer',
    city: 'New York',
  })

  const handleUpdateCity = () => {
    setEmployee(prev => ({
      ...prev,
      city: 'Los Angeles',
    }))
  }

  const [skills, setSkills] = useState(['HTML', 'CSS', 'JavaScript'])

  const handleAddSkill = () => {
    setSkills(prev => [...prev, 'React'])
  }

  const [items, setItems] = useState(['Apple', 'Banana', 'Orange'])

  const handleRemoveLastItem = () => {
    setItems(prev => prev.slice(0, -1))
  }

  const [student, setStudent] = useState({
    name: 'Mark',
    marks: 85,
    result: 'Pending',
  })

  const handleUpdateResult = () => {
    setStudent(prev => ({
      ...prev,
      result: prev.marks >= 50 ? 'Pass' : 'Fail',
    }))
  }

  return (
    <div className='bg-green-500 min-h-screen text-white p-10 flex flex-col items-center gap-10'>
      <div className='flex flex-col items-center gap-3'>
        <h1 className='text-2xl font-bold'>User Details (Object)</h1>
        <p className='text-lg'>Name: {user.name}</p>
        <p className='text-lg'>Age: {user.age}</p>
        <div className='flex gap-2'>
          <button onClick={handleUpdateName} className='bg-black px-4 py-2 text-white rounded'>
            Update Name
          </button>
          <button onClick={handleUpdateAge} className='bg-gray-800 px-4 py-2 text-white rounded'>
            Update Age
          </button>
        </div>
      </div>

      <div className='flex flex-col items-center gap-3'>
        <h2 className='text-2xl font-bold'>Employee Profile</h2>
        <p className='text-lg'>Name: {employee.name}, Role: {employee.role}, City: {employee.city}</p>
        <button onClick={handleUpdateCity} className='bg-blue-800 px-4 py-2 text-white rounded'>
          Update City
        </button>
      </div>

      <div className='flex flex-col items-center gap-3'>
        <h2 className='text-2xl font-bold'>Skills Array</h2>
        <ul className='text-lg list-disc'>
          {skills.map((skill, index) => <li key={index}>{skill}</li>)}
        </ul>
        <button onClick={handleAddSkill} className='bg-purple-800 px-4 py-2 text-white rounded'>
          Add Skill
        </button>
      </div>

      <div className='flex flex-col items-center gap-3'>
        <h2 className='text-2xl font-bold'>Items Array</h2>
        <ul className='text-lg list-disc'>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
        <button onClick={handleRemoveLastItem} className='bg-red-800 px-4 py-2 text-white rounded'>
          Remove Last Item
        </button>
      </div>

      <div className='flex flex-col items-center gap-3'>
        <h2 className='text-2xl font-bold'>Student Record</h2>
        <p className='text-lg'>Name: {student.name}, Marks: {student.marks}, Result: {student.result}</p>
        <button onClick={handleUpdateResult} className='bg-teal-800 px-4 py-2 text-white rounded'>
          Update Result
        </button>
      </div>
    </div>
  )
}

export default NonPrimitive