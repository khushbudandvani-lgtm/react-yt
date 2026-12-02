import React from 'react'

const RightCardContent=(props)=>{
    return (

        <div className='absolute top-0 left-0 h-full w-full  p-4 flex flex-col justify-between'>
                <h2 className='bg-white text-2xl font-semibold  rounded-full h-8 w-8 flex justify-center items-center'>{props.id+1}</h2>
                <div>
                    <p className='leading-normal text-white mb-2'>{props.intro}</p>
                    <div>
                        <button className='bg-blue-600 text-white font-medium px-2 py-1 rounded-full'>{props.tag}</button>
                        <button className='bg-blue-600 text-white font-medium px-2 py-1 rounded-full'><i className="ri-arrow-right-line"></i></button>
                    </div>
                </div>
        </div>
    )
}
export default RightCardContent