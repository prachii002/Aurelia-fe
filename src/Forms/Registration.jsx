import { useState } from "react";

function Sign() {
    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        phoneNumber: ""
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setUser((prev) => ({ ...prev, [name]: value }));
    };

    const handleFormSubmit = (event) => {
        event.preventDefault(); 
        console.log(user);
    };

    return (
        <>
        <form onSubmit={handleFormSubmit}>
            <div className="container"> 
            <h1> Signup Form</h1>
            <p> Please fill this form to create an account!</p>

            <label htmlFor="firstName">
                <b>First Name</b>
            </label>
            <input
                type="text"
                name="firstName"
                placeholder="Enter firstName"
                required
                value={user.firstName}
                onChange={handleInputChange}
            />

            <label htmlFor="lastName">
                <b>Last Name</b>
            </label>
            <input
                type="text"
                name="lastName"
                placeholder="Enter lastName"
                required
                value={user.lastName}
                onChange={handleInputChange}
            />

            <label htmlFor="email">
                <b>Email</b>
            </label>
            <input
                type="email" 
                name="email"
                placeholder="Enter email"
                required
                value={user.email}
                onChange={handleInputChange}
            />

            <label htmlFor="password">
                <b>Password</b>
            </label>
            <input
                type="password"
                name="password"
                placeholder="Enter password"
                required
                value={user.password}
                onChange={handleInputChange}
            />

            <label htmlFor="phoneNumber">
                <b>Phone Number</b>
            </label>
            <input
                type="tel" 
                name="phoneNumber"
                placeholder="Enter phoneNumber"
                required
                value={user.phoneNumber}
                onChange={handleInputChange}
            />

            <p>
                By creating an account you agree to our{" "}
                <a href="#" style={{ color: "blue" }}>
                Terms & Policy
                </a>
            </p>

            <div className="clear">
                <button type="submit" className="btn">
                SignUp
                </button>
            </div>
            </div>
        </form>

        <section className="Summary" style={{ marginTop: "20px" }}>
            <p>
            Hello my name is{" "}
            <span>
                {user.firstName} {user.lastName}
            </span>
            . My email address is <span>{user.email}</span> and my phone number is{" "}
            <span>{user.phoneNumber}</span>
            </p>
        </section>
        </>
    );
    }

    export default Sign;