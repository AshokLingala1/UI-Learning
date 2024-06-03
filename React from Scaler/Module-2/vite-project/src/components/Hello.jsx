import React from 'react';

function Hello({ name, phone,person}) {
  return (
    <div>
      <h1>Hello From React! {name} Phone: {phone}
      <p>Age= {person.age}, Gender={person.gender}</p></h1>
      <p></p>
    </div>
  );
}

export default Hello;
