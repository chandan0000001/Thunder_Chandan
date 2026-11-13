//This is JSX <Javascript xm format>
// const element = <h1>Hello This is Chandan</h1>
// const div = document.getElementById('root');
// ReactDOM.render(element,root);
//this is old above 



//new method 
// const element = <h1>Hello This is Chandan</h1>
// const element2 =  <h2>HELLO</h2>
// const element3  = <>
// <h1>Hello This is Chandan</h1>
// <h2>HELLO</h2>

// </>
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element3);





// // React components : Function 

// function App(){
//     let a = 10;
//     let b = 20;
//     let c = a+b;
//     return <h1>This React function is return JSX {c}  {[10,20,3]} {<h2>HUaaaaa</h2>}  
//     </h1> //{c} is 30 it is shows the dynamic respective value  , Array Possible buut not possible for object  , true , false , {Object shows array }

// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(App())



// function Buttonx(){
//     const isLoggedIn = true;
//     return <h1> {isLoggedIn ? <h2>LogOut</h2> : <h2>Login</h2>}</h1>

// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(Buttonx())



// function Hello(){
//     return (<>
//     <h1>hahahahahahhh</h1>
//     <h2>Mewwwwwww</h2>
//     </>)
// }

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(Hello())



function Hello(props){
    return (
    <>
        <h2>Hello {props.name} and his age {props.age} {props.children}</h2>

        <h4>
            {props.children}
        </h4>
    </>
    
    );

}
//Discuss Props 
//normal js function call
const element = Hello({
    name:"Chandan",
    age:20
})
//react componetnt rendering children 
const anotherElemet = (
    <Hello name="Subham" age={20}  >
    I am children
    </Hello>
);
console.dir(anotherElemet);

const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element) 
root.render(anotherElemet);