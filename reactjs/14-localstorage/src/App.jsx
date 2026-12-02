import React from 'react'

const App=()=>{
  const user={
    username:'sarthak',
    age:20,
    city:'bhopal'
  }
  
  localStorage.setItem('user',JSON.stringify(user))
  const usera=JSON.parse(localStorage.getItem('usr'))
    console.log(usera);
  
  return (
    <div>App</div>
  )
}

export default App