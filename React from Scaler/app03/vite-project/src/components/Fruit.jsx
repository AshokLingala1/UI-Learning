import React from 'react'

function Fruit({Name,Cost}) {
  return (<div>
    
    {Cost<=100?<h3>The Price of {Name} is {Cost}</h3>:" "}
    </div>
  )
}

export default Fruit