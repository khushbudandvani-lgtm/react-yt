
import React from 'react'
import Card from './components/card'
import Navbar from './components/Navbar'
const App=()=>{
  return (
    <div>
      <Navbar />
      <div className='card'>
        <h1>Sarthk Sharma</h1>
        <p>Hello! how are you</p>
      </div>
    
      <Card />
    </div>
  )
}
export default App;
