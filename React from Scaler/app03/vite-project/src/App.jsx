import { useState, useEffect } from 'react'
import Animals from './components/Animals'
import Fruits from './components/Fruits'
import Message from '../../../app04/vite-project/src/components/Message'
function App() {

    const [count, setCount] = useState(0)
    const [text, setText] = useState('')

    let incrementCount=()=>{
      setCount(count+1)
    }
    let handleChange=(e)=>{
      setText(e.target.value)
    }


    useEffect(() =>{
      console.log('Use effect runs')
      document.title=`button for ${count} times`
    },[count])

  return (
      <div>
        <h1>This is my Count value : {count}</h1>
        <input onChange={handleChange} type='text' value={text}></input>
        <h2>{text}</h2>
        <button onClick={incrementCount}>Increment</button>
      </div>
      
    
  )
}

export default App
