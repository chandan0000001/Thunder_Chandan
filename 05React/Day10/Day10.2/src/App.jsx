import Customer from "./Customer"
import Home from "./Home"
import About from "./About"
import Contact from "./Contact"
import { useState } from "react"
import {Routes, Route } from "react-router";
import { NavLink } from "react-router";







function App(){


    return(
        <>
        <nav>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/Contact">Contact</NavLink>
            <NavLink to="/About">About</NavLink>
            <NavLink to="/Customer">Customer</NavLink>
        </nav>
        <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route path="/Contact" element={<Contact></Contact>}></Route>
            <Route path="/Customer" element={<Customer></Customer>}></Route>
            <Route path="/About" element={<About></About>}></Route>
        </Routes>
        </>
    )
}

export default App;