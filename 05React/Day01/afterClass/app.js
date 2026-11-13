// React is a JS library 
//it is a just js object 
//Lets build your own react 


// let h1 = document.createElement('h1')
// h1.textContent = "Hello chandan";
// h1.id = "first"
// h1.class = "second";
// h1.style.backgroundColor="brown"
// h1.style.fontSize='100px';
// h1.style.color="pink"
// const root = document.getElementById('root')
// root.append(h1)





// let h2 = document.createElement('h1')
// h2.textContent = "Kon he be tu ?";
// h2.id = "second"
// h2.class = "third";
// h2.style.backgroundColor="blue"
// h2.style.fontSize='70px';
// h2.style.color="orange"
// h1.append(h2)


//for best approcach we can create function 

// function createElement(tag , attributes , childrean){
//   const element = document.createElement(tag);
//   element.textContent = childrean
    
//   for(const key in attributes){
//     if(key == "style")
//         { 
// // attributes = {id:"first", className: "second", style: {backgroundColor: "pink", fontSize: "100px", color: "brown"}}
// // element = {id:"first", className:"second",style:{backgroundColor: "pink", fontSize: "100px", color: "brown"} }
//             Object.assign(element.style,attributes.style)
//         }
//         else {
//               element[key] = attributes[key];
//         }
  
//   }
//   //element[id] = attributes["first"]
//   return element;
// }


// const el1 = createElement( 'h1',{ id: "first",className: "second",style: { color: "yellow" , backgroundColor:"blue" , fontSize:"100px"}},"Hello man I am text");


// const root = document.getElementById('root')
// root.append(el1);






//RUN manually react laibrary 
// const root = document.getElementById('root')
// const React = {
//         createElement : function (tag , attributes , childrean){
//         const element = document.createElement(tag);
//         element.textContent = childrean
          
//         for(const key in attributes){
//           if(key == "style")
//               { 
//       // attributes = {id:"first", className: "second", style: {backgroundColor: "pink", fontSize: "100px", color: "brown"}}
//       // element = {id:"first", className:"second",style:{backgroundColor: "pink", fontSize: "100px", color: "brown"} }
//                   Object.assign(element.style,attributes.style)
//               }
//               else {
//                     element[key] = attributes[key];
//               }
        
//         }
//         return element;
//       }
// }
// const ReactDOM = {
//     render: function(child,parent){
//         parent.append(child);
//     }
// }

// const el1 = React.createElement( 'h1',{ id: "first",className: "second",style: { color: "yellow" , backgroundColor:"blue" , fontSize:"100px"}},"Hello man I am text");

// ReactDOM.render(el1,root);





// run by the crossorigin pacjkage 
const el1 = React.createElement( 'h1',{ id: "first",className: "second",style: { color: "brown" , backgroundColor:"pinkbr" , fontSize:"100px"}},"Hello man I am text");

ReactDOM.render(el1,root);

