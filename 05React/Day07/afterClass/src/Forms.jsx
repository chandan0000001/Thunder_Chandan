import { useState } from "react";
import { useRef } from "react";

function Forms(){


    const nameRef = useRef(null);
    const ageRef = useRef(null);
    const emailRef = useRef(null);
    const passRef = useRef(null);


    function handleSubmit(e){
        e.preventDefault();
        console.log(nameRef.current);
        console.log(ageRef.current);
        console.log(emailRef.current);
        console.log(passRef.current);
    }

    return (
        <>
        <form onSubmit={handleSubmit}> 
        <input type="text" ref={nameRef} />
        <input type="number" ref={ageRef} />
        <input type="email" ref={emailRef} />
        <input type="password" ref={passRef} />
        <button type="submit">Submit</button>
        </form>
        </>
    )


}

export default Forms;