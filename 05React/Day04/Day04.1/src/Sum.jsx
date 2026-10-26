function Sum(x){
 let num = x.num;
    return (
        <>
        <h1>My total Sum:{num>=0? (num*(num+1)/2): (-num*(num-1)/2)  }</h1>
        </>
    )
}

export default Sum ;