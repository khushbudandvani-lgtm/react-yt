import React, { useState } from 'react'

const App=()=>{
  const [a, setA] = useState(50)

  // let  a=20;
  function changeA(){
    setA(40);
   
  }

  return(
    <div>
      <h1>Value of a is {a} </h1>
      <butto onClick={changeA}>Click</butto>
      {/* <button onClick={changeA}>Click</button> */}
    </div>
  )
}

export default App