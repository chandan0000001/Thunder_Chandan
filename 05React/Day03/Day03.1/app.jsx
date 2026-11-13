import React from "react"
import ReactDOM from "react-dom/client"


function Header(){

    return (

        <h1>Hello man how are you ? This is Header </h1>

    )
}

function Main(){
        return (
            <p>
                Here we are going to Pragraph LAMO EGG 
                <ul>
                    <li>DSA</li>
                    <li>Deep Learning</li>
                    <li>Devopus</li>
                    <li>Chai</li>
                    <li>Dosa</li>

                </ul>
            </p>
        )
}


function Footer(){

    return(
        <h3>I am Footer of this website</h3>
    )
}


function App(){

    return <>
    <Header/> <Main/> <Footer/>
    </>
}


const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(<><Header/> <Main/> <Footer/> </>)
root.render(<App/>)