import { useState, useContext } from "react";
import { UserContext } from "../context/UserContext";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setapassword] = useState("");
    const [message, setMessage] = useState("");

    const { setUsername: saveUsername } = useContext(UserContext);

    const handleLogin = (e) => {e.preventDefault();}

    if (username === "admin" && password === "123"){
        saveUsername(username);
        setMessage("Login Successfully !!!");
    } 
    else {
        setMessage("Invalid UserName or Password !!!");
    }


    return(
        <>
        
        </>
    );
}

export default Login;