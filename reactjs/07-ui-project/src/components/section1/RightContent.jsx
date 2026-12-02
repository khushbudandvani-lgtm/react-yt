import React from 'react'
import RightCard from './RightCard'

const RightContent=(Props)=>{
    console.log(Props.users);
    return (
        <div className='h-full   flex overflow-x-auto flex-nowrap gap-10 p-4 w-2/3 '>
           {Props.users.map(function(elem,idx){
            return <RightCard key={idx} id={idx} img={elem.img} tag={elem.tag} intro={elem.intro}/>
           }
           )}

        </div>
    )}
export default RightContent