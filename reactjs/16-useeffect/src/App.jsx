import React, { useEffect, useState } from 'react'

const App=()=>{

  const[a,setA]=useState(0)
  const[b,setB]=useState(10)

  function achanging(){
    console.log('A ki value change ho gyi');
  }

  function bchanging(){
    console.log('B ki value change ho gayi');
  }

  useEffect(function(){
    achanging()
    console.log('use effect is running');
  },[a])

  return(
    <div>
      <h1>A is {a}</h1>
      <h1>B is {b}</h1>
      <button
      onClick={()=>{
        setA(a+1)
      }}  >Change A</button>
      <button
      onClick={()=>{
        setB(b-1)
      }}>Change B</button>
    </div>
  )
}


  // const [num,setNum]=useState(0)
  // const [num2,setNum2]=useState(100)
  // useEffect(function(){
  //   console.log('use effect is running...');
  // },[num])
  // // function random(){
  //   const a=Math.random()
  //   console.log(a);
  // }

  // random()

  // return(
  //   <div>
  //     <h1>value of num is {num}</h1>
  //     {/* <h1>value of num2 is{num2}</h1>
      // <button
      //  onMouseEnter={()=>{
      //     setNum(num+1)
      //   }}
      //   onMouseLeave={()=>{
      //     setNum2(num2+10)
      //     }
      //   }>
      //   Hover */}
      //   </button>

//     </div>
//   )
// }

export default App