import React from 'react';
import ReactDOM from 'react-dom/client';


function Header(){


    return (
        <>
        <h1>Wealcome to Chandan Era</h1>
        <h2>Here we sell Drugs</h2>
        </>
    )
}


function Main(){

    return (
        <>
        <p>Here we are going to morphin and drugs realted product </p>
        <ul>
            <li>Morphin</li>
            <li>Bear</li>
            <li>Soda</li>
            <li>Drugs</li>
            <li>Petrol</li>
        </ul>
        </>
    )
}


function Footer(){

    return(
        <>
        <h3>I am Footer OF Chandan Era Platform</h3>
        </>
    )
}

function App(){

    return (
        <>
        {/* Header() //it willl treated as text */}
        <Header/>
        <Main/>
        {Footer()}  
        {/* here we set curly bracjket  so footer allowed an above Header is not allowed  */}
        </>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);