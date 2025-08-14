import React from 'react'

 const Page = async ({params}:{params:{teacherId:string}}) => {
  
  const { teacherId } = await params;
  console.log('teacherId', teacherId);
  
  return (
    <div>
      <h1 className='text-center text-2xl font-bold my-4'>TEACHER ID : {teacherId}</h1>
      <hr />
      <p className='text-center mx-10 mt-4'>Welcome Teacher</p>
    </div>
  )
}

export default Page