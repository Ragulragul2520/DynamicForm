import { useState } from "react";

export default function UserDetails(){

    const [user, setUser] = useState({name:"Ragul", age:24})
    // const [name, setName] = useState("Ragul");
    // const [age, setAge] = useState(20);

    const updateUserName = () => {
        // setName("Ram")
        // name=="Ram"?setName("Shyam"):setName("Ram")

    // While updating object need to use spread operator
        setUser({...user, name:"Kavin"})
    }
    const updateUserAge = () => {
        // setAge(30)
        // age==20?setAge(30):setAge(20)
        setUser({...user, age:30})

    }
    return (
    <>
        <h1>User Details</h1>
        <h3>{user.name}</h3>
        <h3>{user.age}</h3>
        <button onClick={updateUserName} >Update UserName</button>
        <button onClick={updateUserAge} >Update UserAge</button>
    </>
    );
}