import { useState } from 'react'


let App = () => {
  let [counter, setCounter] = useState(0);

  let add = () => {
    setCounter(counter<20?++counter:counter);
  };
  let sub = () => {
    setCounter(counter>0?--counter:counter);
  };
  return (
    <>
      <h1>COUNT : {counter}</h1> <br />
      <button onClick={add}>Add</button>
      <br /> <button onClick={sub}>Sub</button>
    </>
  )
};

export default App;
