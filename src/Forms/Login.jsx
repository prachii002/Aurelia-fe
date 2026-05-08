import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../Store/Index";
import { FiX } from "react-icons/fi"; 

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);

    const handleFormSubmit = (event) => {
        event.preventDefault();
        const LoginData = { email, password };
        login(LoginData);
    };

    return (
        <div className="w-full h-full flex items-center justify-center px-4 mt-27.5">
        <div className="max-w-md w-full bg-white p-10 md:p-14 shadow-sm border border-gray-100 relative">
            <Link
            to={-1}
            className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
            >
            <FiX size={20} />
            </Link>

            {/* Header */}
            <div className="text-center mb-10">
            <h1 className="text-2xl md:text-3xl font-serif tracking-[0.3em] uppercase text-gray-800">
                Welcome Back
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-gray-400 uppercase mt-2">
                Login in to your Aurélia account
            </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
            <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-semibold">
                Email
                </label>
                <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-secondary transition-colors bg-transparent placeholder:text-gray-300"
                required
                autoComplete="off"
                />
            </div>

            {/* Password Field */}
            <div>
                <label className="block text-[10px] tracking-[0.2em] uppercase text-gray-500 mb-2 font-semibold">
                Password
                </label>
                <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-b border-gray-300 py-3 text-sm focus:outline-none focus:border-secondary transition-colors bg-transparent placeholder:text-gray-300"
                required
                autoComplete="off"
                />
                <div className="text-right mt-2">
                <button
                    type="button"
                    className="text-[9px] tracking-widest uppercase text-gray-400 hover:text-secondary transition-colors"
                >
                    Forgot Password?
                </button>
                </div>
            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="w-full bg-black text-white py-4 text-[11px] tracking-[0.3em] uppercase hover:bg-secondary transition-all duration-500 mt-8 shadow-lg hover:shadow-secondary/20"
            >
                Sign In
            </button>
            </form>

            {/* Footer Links */}
            <div className="mt-10 text-center border-t border-gray-100 pt-8">
            <p className="text-[11px] text-gray-500 tracking-wide">
                Don't have an account?{" "}
                <Link
                to="/register"
                className="text-black font-semibold hover:text-secondary underline underline-offset-4 transition-colors"
                >
                CREATE ONE
                </Link>
            </p>
            </div>
        </div>
        </div>
    );
}

export default Login;
