import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'


const Page1Content=(Props)=>{
    // console.log()
    return (
        <div className='py-3 flex items-center gap-10 h-[90vh]'>
           <LeftContent />
           <RightContent users={Props.users} />
        </div>
    )}
export default Page1Content