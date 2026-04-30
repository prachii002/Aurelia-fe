import { useState } from "react";
function Login() {

const [username,setUsername] = useState("")
const [password, setPassword] = useState("")

    // const [user, setUser] = useState({
    //     UserName: "",
    //     password: "",
    // });

    // const handleInputChange = (e) => {
    //     const { name, value } = e.target;
    //     setUser((prev) => ({ ...prev, [name]: value }));
    // };

    const handleFormSubmit = (event) => {
        event.preventDefault();
        const LoginData ={
            username,
            password
        }
        console.log(LoginData)
    };

    return (
        <div className="card1">
            <div className="card2">
                <h1>Login Form</h1>
                <form onSubmit={handleFormSubmit}>
                    <label htmlFor="username">
                        <b>Username</b>
                    </label>
                    <input
                        type="text"
                        name="username"
                        placeholder="Enter Username"
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        autoComplete="off"
                    />

                    <label htmlFor="password">
                        <b>Password</b>
                    </label>

                    <input
                        type="password" 
                        name="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        autoComplete="off"
                    />

                    <button type="submit" className="btn">
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;