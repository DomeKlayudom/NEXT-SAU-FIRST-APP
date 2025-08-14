import React from 'react'

const Page = ({params}:{params:{stuCode:string}}) => {
  
  const { stuCode } = params;
  
  return (
    <div>
      <h1 className='text-center text-2xl font-bold my-4'>STUDENT CODE : {stuCode}</h1>
      <hr />
      <p className='text-center mx-10 mt-4'>Welcome Student</p>
    </div>
  )
}

export default Page