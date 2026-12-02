
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index,setIndex]=useState(1)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=20`
    );

    setUserData(response.data);
  }

  useEffect(function () {
    getData();
  }, [index]);

  let printUserData =
    <h3 className='text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2  -translate-y-1/2 text-sm'>
      Loading...
    </h3>;

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank" rel="noreferrer">

            <div className='h-40 w-44 overflow-hidden rounded-xl'>
              <img
                className='h-full w-full object-cover'
                src={elem.download_url}
                alt={elem.author}
              />
            </div>

            <h2 className='font-bold text-lg'>
              {elem.author}
            </h2>

          </a>
        </div>
      )
    })
  }

  return (
    <div className='bg-black overflow-auto min-h-screen text-white p-4'>
      < h1 className='fixed bg-red-500 text-6xl'>{index}</h1>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>

      <div className='flex gap-6 justify-center items-center p-4'>
          <button 
            className='bg-amber-400 cursor-pointer active:scale-95 text-sm text-black rounded px-4 py-2 font-semi-bold'
            onClick={()=>{
                  // console.log('prev button clicked')
                if(index>1){
                  setIndex(index-1)
                  setUserData([])
                   printUserData='Loading...'
                }
                  
           }}>
            Prev
          </button>

          <button 
            className='bg-amber-400 cursor-pointer active:scale-95  text-sm text-black rounded px-4 py-2 font-semi-bold'
            onClick={()=>{
                    //  console.log('next button clicked')
                    setIndex(index+1)
                    setUserData([])
                  }}
            >
            Next
          </button>

      </div>

    </div>
  )
}

export default App
