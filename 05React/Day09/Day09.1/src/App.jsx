import { useState } from "react";

 
function App(){

  const [count , setCount] = useState(0);

  return (
    <>
    <h1>Counter is: {count}</h1>
    <button onClick={()=>setCount(count=>count+1)}>Inrement</button>
    <button onClick={()=>setCount(count=>count-1)}>Decrement</button>
    </>
  )
  
}

export default App;