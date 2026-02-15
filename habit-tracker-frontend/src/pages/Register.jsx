import api from '../services/axios';
import { useState } from 'react';

function Register() {
    const [username,setUsername] = useState('');
    const [email,setEmail] = useState('');
    const [pass,setPass] = useState('');
    const [message,setMessage] = useState('')

    const handleRegister = async(e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register',{username,email,password:pass});
            setMessage("Registration sucessful");
        } catch(err) {
            setMessage("Registration failed. Email already in use");
        }
    };

    return(
        <div className='items-center flex justify-center h-screen bg-gray-100'>
            <form onSubmit={handleRegister} className='bg-white p-8 rounded-lg shadow-md w-full max-w-sm'>
                <h2 className='text-2xl font-bold mb-4 text-center'>Register</h2>

                <input type='text' placeholder='Username' value={username} onChange={(e) => setUsername(e.target.value)}
                    className='w-full p-2 mb-3 border border-gray-300 rounded' required
                />

                <input type='email' placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}
                    className='w-full p-2 mb-3 border border-gray-300 rounded' required
                />

                <input type='password' placeholder='Password' value={pass} onChange={(e) => setPass(e.target.value)}
                    className='w-full p-2 mb-3 border border-gray-300 rounded' required
                />

                <button type='submit' 
                    className='w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 hover:shadow-sm'
                >
                    Register
                </button>

                {message && (
                    <p className='text-sm text-center mt-4 text-red-500'>
                        {message}
                    </p>
                )} 

                </form>
        </div>
    );
}

export default Register;
