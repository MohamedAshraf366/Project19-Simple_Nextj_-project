import { Loader } from 'lucide-react'
import React from 'react'

function loading() {
  return (
    <div className='flex flex-col items-center justify-center mt-20'>
    <Loader className="animate-spin" size={300} />
    <p className='text-6xl text-blue-600'>Loading ............</p>
  </div>
  )
}

export default loading