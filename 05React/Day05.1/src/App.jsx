import { useEffect, useState } from 'react'

function App(){

  const [time, setTime] = useState( new Date().toLocaleTimeString());
  const [show,setShow]  = useState(true);


useEffect(()=>{

  if(!show){
    return;
  }

  const intervalID =  setInterval(()=>{
   setTime(new Date().toLocaleTimeString()) ;
   console.log("Hello")
  },1000)

  return()=>{
    clearInterval(intervalID);
  }
},[show])

 

  return (
    <>
    
    <button onClick={()=>setShow(!show) }>{show ? "Show" : "Hide"} </button>
   
    {
      // show? <h1>Current Time : {time}</h1> : " "
      show && <h1>Current Time : {time}</h1>
      //log operator if first value is true then return the next value 
    }
    </>
  )
}

export default App;