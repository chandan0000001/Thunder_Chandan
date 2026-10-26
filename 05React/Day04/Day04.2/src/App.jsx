import { useState } from 'react';
function App(){

  const [user , setUser] = useState([]);
  const [count ,setCount ] = useState([10])
  async function Github(){
    const res = await fetch(`https://api.github.com/users?per_page=${count}`);
    const data = await res.json();
    setUser(data);
    console.log(data);
  }
  
  return (
    <>
        <h1>Github User Profile: </h1>
        <input style={{fontSize:"40px" , padding:"10px" }} type="number" value={count} onChange={(e)=>setCount(e.target.value)} />
        <button onClick={Github}>Get User</button>
        <div>
              {
                user.map((u)=> <img key={u.id} src={u.avatar_url} alt={u.login} height={"100px"} width={"100px"}/>)
              }
        </div>
      
    </>

  )

}

export default App;