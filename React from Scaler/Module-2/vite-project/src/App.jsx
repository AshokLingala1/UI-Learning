import React from 'react';
import Hello from './components/Hello';

function App() {
  const phone1 = [1, 2, 3, 4, 5];
  const phone2=[6,7,8,9,10];
  const phone3=[11,12,13,14,15];
  const person1={
    age:10,
    gender:'Male'
  };
  const person2={
    age:23,
    gender:'Male'
  };
  const person3 = {
    age:23,
    gender:'Male'
  };
  return (
    <>
      <Hello name='Ashok' phone={phone1} person={person1}/>
      <Hello name='Ajay' phone={phone2} person={person2}/>
      <Hello name='Nagendra' phone={phone3} person={person3}/>
    </>
  );
}

export default App;
