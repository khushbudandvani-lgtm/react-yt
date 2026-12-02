import React from 'react'
import Navbar from './navbar'
import Page1Content from './page1content'


const Section1=(Props)=>{
   

    return (
        <div className='h-screen w-full'>
            <Navbar />
            <Page1Content users={Props.users}/>
        </div>
    )}
export default Section1