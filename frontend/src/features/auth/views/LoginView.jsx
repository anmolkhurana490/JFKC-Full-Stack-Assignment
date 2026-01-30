import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import AuthViewModel from '../viewmodels/AuthViewModel';

const LoginView = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        const { email, password } = formData;

        const result = await AuthViewModel.login({ email, password });

        if (result.success) {
            alert("Login successful");
            navigate('/');
        } else {
            alert(`Login failed: ${result.message}`);
        }
    }

    return (
        <div className='bg-green-100 h-screen flex flex-col items-center'>
            <h1 className='text-center pt-32 text-3xl'>Login Page</h1>

            <div className='bg-blue-200 w-full mx-4 md:w-1/2 max-w-2xl mt-16 flex flex-col gap-4 px-8 py-4 rounded-2xl'>
                <label htmlFor="email" className='flex flex-col gap-1'>
                    <div className='text-lg'>Email:</div>
                    <input
                        type="email"
                        id='email'
                        placeholder='Enter your email'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    />
                </label>

                <label htmlFor="password" className='flex flex-col gap-1'>
                    <div className='text-lg'>Password:</div>
                    <input
                        type="password"
                        id='password'
                        placeholder='Enter your password'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    />
                </label>

                <button
                    onClick={handleSubmit}
                    className='bg-blue-700 text-white px-4 py-2 mt-4 rounded-2xl'
                >
                    Login
                </button>
            </div >
        </div >
    )
}

export default LoginView
