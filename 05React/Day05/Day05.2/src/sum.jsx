import React from "react";

const Sum = React.memo(()=>{

    return(
        <>
        <h1>Sum is: {100*(100+1)/2}</h1>
        </>
    )
}
)
export default Sum;