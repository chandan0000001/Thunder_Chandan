
function fifth(){
  console.log("fifth");
}



function fourth(){
  console.log("Fourth");
  fifth();
}




function Third(){
  let b = 0 ;
  console.log("Third" , b );
  fourth();
}



function Second(){
  console.log("Second");
    Third();
  
}




function first(){
  console.log("First ")
  Second();
}

first();












