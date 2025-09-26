
import { useEffect, useLayoutEffect } from 'react'
import './App.css'

function App() {
useEffect(()=>{
  console.log("After paint")
})

useLayoutEffect(()=>{
  console.log("Before paints")
})

  return (
    <>
  
    </>
  )
}

export default App
