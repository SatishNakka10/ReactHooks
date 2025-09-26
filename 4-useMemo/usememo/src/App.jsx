
import { useEffect, useMemo, useState } from 'react'
import './App.css'

function App() {
const[count,setcount]=useState(0)

let num1=5
let num2=21

let sum=useMemo(()=>{
  return num1+num2
},[num1,num2])


  return (
    <>
    <button onClick={()=>{setcount(count+1)}}>Update Counter</button>
    <h1>Count : {count}</h1>

    <h2>{sum}</h2>
 
    </>
  )
}

export default App
