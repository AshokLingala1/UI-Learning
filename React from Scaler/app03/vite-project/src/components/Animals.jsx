import React from 'react'

function Animals() {
  let animals=["cat","dog","lion"];

  return (
    <h1><div> <ol>{
      animals.map((animal)=>(
        <li>{animal}</li>
      ))
    }
    </ol>
   
      
    </div>
    </h1>
  )
}

export default Animals