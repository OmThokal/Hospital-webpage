import React from 'react'
import Image from 'next/image'
const Notfound = () => {
  return (
    <div className='text-center'>
      <Image src='/404.gif' alt='error-404'  width={1000} height={1000}/>
    
    </div>
  )
}

export default Notfound
