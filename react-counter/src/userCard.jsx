

function userCard({name,age}){
    return(
        <div>
            <h2>name:{name+"hh"}</h2>
            <h2>age:{age>18?"adult":"child"}</h2>
        </div>
    )
}
export default userCard;
