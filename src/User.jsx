function User(props){
    // default props ma pass karva {props="dhruvin"}
    console.log(props)
    // directly use pass name direct access name 
    return(
        <div style={{color:"green"}}>
            <h1>User Componant {props.name}</h1>
        </div>
    )
}
export default User