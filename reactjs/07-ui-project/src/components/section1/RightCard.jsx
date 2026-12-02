import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCardContent from './RightCardContent'

const RightCard=(props)=>{
    return(
        <div className='h-full w-50 bg-red-500  overflow-hidden relative rounded-4xl'>
            <img className='h-full w-full object-cover' src={props.img} alt="hi"/>
            <RightCardContent id={props.id} tag={props.tag} intro={props.intro}/>
        </div>
    )}
export default RightCard
