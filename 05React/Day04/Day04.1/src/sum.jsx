

function Sum(props){


    return (
        <>

        <h1>
            My total Sum:  { props.num>0 ? (props.num*(props.num+1)/2) : (-props.num*(-props.num+1)/2) }
       </h1>
            
            </>
    )
}

export default Sum;