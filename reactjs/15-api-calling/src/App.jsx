// import React from 'react'
import React,{useState} from 'react'
import axios from 'axios'
const App=()=>{

  const [data,setData]=useState([])

  const getData=async()=>{
    const response=await axios.get('https://picsum.photos/v2/list')
    setData(response.data)
  }
  // async function getData(){
  //   // console.log('Data aa gaya');
  //   const response=await fetch('https://jsonplaceholder.typicode.com/posts/1')
  //   console.log(response);
  
  // }

  // const getData=async()=>{
  //   const response=await axios.get('https://jsonplaceholder.typicode.com/posts/1')
  //   console.log(response.data);

  // }

    // const response=await fetch('https://jsonplaceholder.typicode.com/posts/1')
    // const data=await response.json()
    // console.log(data);}

  

  return(
    <div>
      <button onClick={getData}>Get Data</button>
      <div>
          {data.map(function(elem,idx){
            return <h3>hello{elem.author}</h3>
          })}
      </div>
    </div>
  )
}

export default App