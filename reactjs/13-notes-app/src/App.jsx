
import React from 'react'

const App = () => {
  const submitHandler=(e)=>{
    e.preventDefault()
    console.log('Form Submitted')
  }



  return (

<div className='h-screen lg-flex bg-black text-white'>

  <div className='flex items-center '>

    {/* Left side: Inputs and Button */}
    <form onSubmit={(e)=>{
      submitHandler(e)
    }}
    className='flex w-1/2 flex-col gap-4 p-10'>

      <input
        type="text"
        placeholder='Enter Notes Heading'
        className='font-medium outline-none p-3 w-full border-2 rounded-2xl'
      />

      <input
        type="text"
        placeholder='Write Details'
        className='font-medium h-20 outline-none p-3 w-full border-2 rounded-2xl'
      />

      <button className='font-medium outline-none bg-white w-full text-black p-3 rounded'>
        Add Notes
      </button>

    </form>

    {/* Right side: Image */}
    <img
      className='w-40 h-40 object-contain'
      src="https://img.magnific.com/free-vector/studying-woman-writing-with-pencil-isolated_18591-83824.jpg?semt=ais_hybrid&w=740&q=80"
      alt="Notes"
    />

  </div>
  <div className='flex flex-wrap p-5'>
    <div className="h-30 w-30 rounded-2xl bg-white">

    </div>
  </div>

</div>


  )}
export default App
