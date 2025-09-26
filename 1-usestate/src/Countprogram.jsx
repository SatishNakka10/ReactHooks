import React, { useState } from 'react'

const Countprogram = () => {
    const [count,setcount]=useState(0)
const increase=()=>{
    setcount(count+1)
}
const decrease=()=>{
    setcount(count-1)
}
const reset=()=>{
    setcount(0)
}


  return (
    <div>
      <h1>Count:{count}</h1>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Countprogram
