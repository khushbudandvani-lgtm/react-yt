import React from 'react'
const App=()=>{
  function btnClicked(){
    console.log('button is clicked')
  }

  function mouseEnter(){
    console.log('Mouse Entered')
  }

  function inputChanging(elem){
   console.log(elem)
  }

  return (
    <div>
      <button onMouseEnter={mouseEnter} onClick={btnClicked}>Click here</button>
      <input onChange={function(elem){
        inputChanging(elem.target.value) 
      }}
        type="text" placeholder='Enter Name'/>

      <div onMouseMove={(elem)=>{
        console.log(elem.clientX)
      }}
        className='box'>
      
       </div>
    </div>
  )
}
export default App