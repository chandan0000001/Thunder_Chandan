import { useState } from "react";
import Sum from "./sum";
function App(){
  const [count,setCount] = useState(0);

  return (
    <>
      <h1>Counter is: {count}</h1>
  <button onClick={()=>setCount(count+1)}>Increamnet</button>    
  <button onClick={()=>setCount(count-1)}>Decerment</button>    
   <Sum num={count} ></Sum>
    </>
  )
}

export default App;