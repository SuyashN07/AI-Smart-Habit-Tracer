import { useState } from "react";
import api from '../services/axios';

function Login() {
    const [email,setEmail] = useState('');
    const [pass,setPass] = useState('');
    const [message,setMessage] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('/auth/login', {email,password:pass});
            localStorage.setItem('token',res.data.token);
            setMessage("Login successful");
        } catch(err) {
            setMessage("Login failed. Invalid credentials.");
            console.log(err);
        }
    }

    return(
        <div className="flex items-center justify-center h-screen bg-gray-100">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
                <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>

                <input type='email' placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 mb-3 border border-gray-300 rounded" required/>

                <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)}
                    className="w-full p-2 mb-3 border border-gray-300 rounded" required/>

                <button type="submit" 
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Login
                </button>

                {message && (
                    <p className="mt-4 text-center text-sm text-red-500">{message}</p>
                )}
            </form>
        </div>
    )
};

export default Login;