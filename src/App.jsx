import React, { useState } from 'react'

const App = () => {

  const [Value, setValue] = useState(0)

  const increasevalue = () => {
    setValue(Value + 1)
  }

  const decreasevalue = () => {
    setValue(Value - 1)
  }

  const resetvalue = () => {
    setValue(0)
  }

  return (

    <div className='h-screen bg-white'>

      <h1 className='text-center text-5xl pt-5 font-bold my-10 uppercase'> Counter</h1>

      <div className='flex justify-center items-center'>

        <div className='bg-black rounded-2xl flex flex-col items-center gap-4 shadow-lg h-100 w-70 p-3'>

          <h1 className='h-full w-full p-3 text-5xl font-bold rounded-3xl flex justify-center items-center bg-linear-to-r from-blue-200 via-blue-300 to-blue-600'>{Value}</h1>

          <div className='flex gap-4'>

            <button
              onClick={decreasevalue}
              className='px-6 py-2 bg-red-500 rounded-lg text-xl font-bold'
            >
              -
            </button>

            <button
              onClick={resetvalue}
              className='px-6 py-2 bg-white text-black rounded-lg font-semibold'
            >
              Reset
            </button>

            <button
              onClick={increasevalue}
              className='px-6 py-2 bg-green-500  rounded-lg text-xl font-bold'
            >
              +
            </button>


          </div>

        </div>

      </div>

    </div>
  )
}

export default App