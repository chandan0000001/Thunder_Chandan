import { useState } from "react"
import Sum from './sum.jsx';

function App() {


  const [count, setCount] = useState(100);


  return (
      <>
          <h1>Counter is: {count}</h1>

          <button onClick={() => setCount(count + 1)}>
              Increment
          </button>

          <Sum />
      </>
  );
}  

export default App;              b 