import React from 'react'
function Message() {

  function sayHello(){
    console.log('Hello to Everyone from Message')
  }

  return (
    <button onClick={sayHello}>Click here to say Hello</button>
  )
}

export default Message