import React from 'react'

const App=()=>{
  const submithandler=()=>{
    console.log('form submitted')
  }
  return(
    <div>
      <form onSubmit={submithandler}>
        <input type="text" placeholder='Enter your name'/>
        {/* <input type="text"/> */}
        <button>submit</button>
      </form>
    </div>
)
}
export default App