import React from 'react'
import { useState } from 'react'

const Count = () => {

  const [count,setCount] = useState(0);
  const [factor,setFactor] = useState(1);

  function IncerementCount(){
    setCount(count+factor)
  }
  function DecrementCount(){
    setCount(count-factor)
  }

function IncrementFactor(){
  setFactor(factor+1)
}
function DecrementFactor(){
  setFactor(factor-1)
}

  return (
    <div>
      <h1>This is my Counter ={count}</h1>
      <button onClick={IncerementCount}>Increment</button>
      <button onClick={DecrementCount}>Decrement</button>
      <h1>Set my Factor ={factor}</h1>
      <button onClick={IncrementFactor}>Increment</button>
      <button onClick={DecrementFactor}>Decrement</button>
      </div>
  )
}

export default Count