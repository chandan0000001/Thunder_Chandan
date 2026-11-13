import { useState } from "react";

function  App(params) {  

  let [count,setCount] = useState(0);

  function incrementNumber(){
    count++;
    setCount(count);

  }

  function decrementNumber(){
    count--;
    setCount(count);
  }

    return (
    <>
  <h1>Counter : {count}</h1>
  <button onClick={incrementNumber}>Increment</button>
  <button onClick={decrementNumber}>Decrement</button>
    </>
  )
}

export default App;