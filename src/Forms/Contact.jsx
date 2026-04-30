import { useState } from "react";
function Contact(){

    const [user,setUser]=useState({
        userName :"",
        password : "",
        message: ""
    })

const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = (event) => {
        event.preventDefault(); 
        console.log(user);
    };
    return(
            <div className="hero">
                <div className="hero1">
                    <h1>Contact Form</h1>
            <form onSubmit={handleFormSubmit}>
            <label htmlFor="username"> <b>Username</b> </label>
                    <input
                        type="text" name="username" placeholder="Enter Username"
                        value={user.userName} onChange={handleInputChange}
                        autoComplete="off"
                    />

            <label htmlFor="password"> <b>password</b> </label>
                    <input
                        type="password" name="username" placeholder="Enter password"
                        value={user.password} onChange={handleInputChange}
                        autoComplete="off"
                    />

                    <label htmlFor="message"> <b>message</b> </label>
                    <textarea
                        type="text" name="message" placeholder="Enter message"
                        value={user.message} onChange={handleInputChange}
                        autoComplete="off"
                    />
                    <button type="submit" >
                        SEND MESSAGE !
                    </button>

            </form>
        </div>
        </div>
        );
}
export default Contact