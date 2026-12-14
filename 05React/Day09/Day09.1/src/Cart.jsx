import { useState } from "react";

function Cart (){

    const [foodIteam , setFoodIteam ] = useState(["Orange "," Apple ","Bannana "]);

    function Increment(){

        setFoodIteam([...foodIteam,"mango"]);
    }

    function Decrement(){

    }
    return (

        <>
        <h1>My Food Iteam: </h1>
        <ul>
            {
                foodIteam.map((food)=><li key={food}>{food}</li>)
            }
        </ul>
        <button onClick={Increment}>Increment</button>
        <button onClick={Decrement}>Decrement</button>

        </>

    )

}

export default Cart;