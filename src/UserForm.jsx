import { useState } from "react"


const UserForm = () => {

    const [user, setUser] = useState({
        name:"Ram",
        age: 25, 
        gender: "Male",
        isMarried : true,
        country:"India",
        bio: ""
    });

    function change(e) {
        const name = e.target.name;
        const value= e.target.type==="checkbox"?e.target.checked : e.target.value
        setUser({...user, [name]: value});
    }
        
    return <>
        <table>
            <tbody>
                <tr>
                    <td>Name:</td>
                    <td>{user.name}</td>
                </tr>
                <tr>
                    <td>Age: </td>
                    <td>{user.age}</td>
                </tr>
                <tr>
                    <td>Gender: </td>
                    <td>{user.gender}</td>
                </tr>
                <tr>
                    <td>Marital Status: </td>
                    <td>{user.isMarried ? "Married": "Not Married"}</td>
                </tr>
                <tr>
                    <td>Country:</td>
                    <td>{user.country}</td>
                </tr>
                <tr>
                    <td>BioGraphy:</td>
                    <td>{user.bio}</td>
                </tr>
            </tbody>
        </table>
        <form>
            <input type="text" placeholder="Full Name" value={user.name} onChange={change} name="name"/>
            <input type="number" placeholder="Age" value={user.age} onChange={change} name="age"/>
            <div className="gender">
                <label htmlFor="gender">
                    <input type="radio" name="gender" onChange={change} id="male" checked={user.gender=="Male"} value="Male" name="gender"/>
                         Male
                </label>
                <label htmlFor="gender">
                    <input type="radio" name="gender" onChange={change} id="female" checked={user.gender=="Female"} value="Female" name="gender"/>
                        Female
                </label>
            </div>
                <label htmlFor="isMarried">
                    <input type="checkbox" onChange={change} id="isMarried" checked={user.isMarried} name="isMarried"/>
                        IsMarried
                </label>
            <div className="select-div">
                <label htmlFor="country">Select Country: </label>
                <select name="country" id="country" value={user.country} onChange={change}>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Germany">Germany</option>
                    <option value="Japan">Japan</option>
                </select>
            </div>
            <textarea name="bio" 
            id="bio" cols="10" rows="10" 
            placeholder="Write about youself"
            value={user.bio} onChange={change}/>
        </form>
    </>
}

export default UserForm