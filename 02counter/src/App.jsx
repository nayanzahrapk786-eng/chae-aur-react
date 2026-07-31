import { useState } from 'react'


import './App.css'


function App(){
  let[counter,setCounter] =useState(15)
  const addValue=()=>{
    console.log("clicked",counter);
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
    setCounter(prevCounter => prevCounter+1)
  }
  const removeValue=() =>{
    setCounter(counter-1)
  }
  return(
    <>
    <h1>chai aur react</h1>
    <h2>Counter Value:{counter}</h2>
    <button
      onClick={addValue}>Add value{counter}
    </button>
    <br />
    <button onClick={removeValue}>remove value{counter}</button>
    <p>footer:{counter}</p>

    </>
  )
}
         
           
     

export default App
