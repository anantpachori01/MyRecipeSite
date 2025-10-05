import React from 'react'
import Mainroute from './routes/Mainroute'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div className='py-10 px-[10%] bg-gray-800 text-white font-thin w-screen h-screen '>
      <Navbar/>
      <Mainroute/>
    </div>
  )
}

export default App