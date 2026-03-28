
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Navbar/HomePage/Banner'
import Players from './Components/Navbar/HomePage/Players/Players'
import Navbar from './Components/Navbar/Navbar'
import { ToastContainer } from 'react-toastify'

const fetchPlayer = async () => {
  const res = await fetch ("/data.json")
  return res.json();
}


function App() {
  const playerPromise = fetchPlayer ()
  const [coin , setCoin]= useState(50000)
 
  return (
    <>
 <Navbar coin={coin}></Navbar>
 <Banner></Banner>
 <Suspense fallback={<span className=' text-5xl font-bold'>Players Loading....</span>}>

  <Players playerPromise={playerPromise} coin={coin} setCoin={setCoin}></Players>

 </Suspense>
 {/* toast */}
  <ToastContainer />
    </>
  )
}

export default App
