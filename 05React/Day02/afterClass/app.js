

//this is called JSX java script xml format 
//babel is converter 
// const element = <h1>Hello Chandan</h1>;
// const element2 = <div>I am the legent</div>

 // const element3 = <div>
// <h1>Hello Chandan</h1>
// <div>I am the legend</div>
// </div>

//old method
// const root = document.getElementById('root');
// ReactDOM.render(element,root);

//new method
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(App());


// react componet :  Function 
// number, string, array: Inko display kar deta hai
// true, false, null, ismein error nahi dega, leking kuch display nahi karayega
//Object error phekega 
// function App(){
//     //write the code here 
//     let a = 10;
//     let b = 20;
//     let c = a+b;
//     console.log(c);
//     return <h1>Hello Chandan {c} and {21*2} and {null} {true} {false} This is array - {[10,34,2,4,55]} Object not allowed  jsx  {<p>Lorem paragraph</p>}</h1>
// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(App());


// //login logout button 
// function log(){
//     const isLoggedIn = true;
//     return <h3>Hello please {isLoggedIn? <h2>logout</h2> :<h2>Login</h2>} </h3>
// }
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(log());







// function hello(){
//     return  <>
//     <h1>Hello bhaii </h1>
//     <h3>Match laga de bhaii </h3>
//     </>
// }
// const element = <hello/>;
// const element2 = <h2>Heloo i am HTML element</h2>
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(element2());






//props 
function Hello(props){
        return  <>
        <h1>Hello bhaii </h1>
        <h3>Match laga de bhaii </h3>
        <h4>Hello{props.name} and his age is {props.age}</h4>
        </>
    }
// const element = hello({name:"Chandan",age:20});
const element = <Hello name="Chandan" age={20} />;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(element);