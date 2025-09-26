import { useEffect, useRef, useState } from 'react'

import './App.css'
import Domelement from './Domelement'

function App() {
  const [value,setvalue]=useState(0)

const count=useRef(0)

useEffect(()=>{
  count.current=count.current+1
})


const increase=()=>{
setvalue(value+1)
}

const decrease=()=>{
setvalue(value-1)
}

const reset=()=>{
setvalue(0)
}

  return (
    <>

    <h1>value:{value}</h1>
    <button onClick={increase}>Increase</button>
    <button onClick={decrease}>Decrease</button>
    <button onClick={reset}>Reset</button>

    <h1 >Render Count : {count.current}</h1>
      <Domelement/>
    </>
  )
}

export default App
