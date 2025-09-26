

import { useReducer } from 'react'
import './App.css'

function App() {

  const initialstate={count:0}

  const reducer=(state,action)=>{
    switch(action.type){
      case "increase":{
        return {count:state.count+1}
    }
    case "decrease":{
      return {count:state.count-1}
    }
    default :{
      return state
    }
  }}

const[state,dispatch]=useReducer(reducer,initialstate)

  return (
    <>

    <h1>{state.count}</h1>
    <button onClick={()=>{dispatch({type:'increase'})}}>increase</button>
<button onClick={()=>{dispatch({type:'decrease'})}}>decrease</button>

    </>
  )
}

export default App
