import React from 'react'
import { useRef } from 'react'

const Domelement = () => {

    const inputelement=useRef()

    const submit=()=>{
inputelement.current.style.background="blue"
    }

  return (
    <div>
      <input type="text" name="" id=""  ref={inputelement}/>
      <button onClick={submit}>Submit</button>
    </div>
  )
}

export default Domelement
