import React, { useState } from 'react'

function Form() {

  const [name,setName] = useState({fristName:'',lastName:''});

  return (
    <div>
      <form>
        <label>First Name :</label>
        <input onChange={(e)=>setName({...name,fristName:e.target.value})} type="text" value={name.fristName} />
        <label> Last Name :</label>
        <input onChange={(e)=>setName({...name,lastName:e.target.value})} type="text" value={name.lastName} />
        <h1>{name.fristName}-{name.lastName}</h1>
      </form>
    </div>
  )
}

export default Form