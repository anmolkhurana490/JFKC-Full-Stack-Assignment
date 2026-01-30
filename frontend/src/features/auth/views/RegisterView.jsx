import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import useAuthViewModel from '../viewmodels/AuthViewModel';
import AuthViewModel from '../viewmodels/AuthViewModel';

const RegisterView = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        role: 'user',
        password: '',
        confirmPassword: ''
    });

    const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        });
    }

    const handleSubmit = async (e) => {
        const { name, email, role, password, confirmPassword } = formData;

        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const result = await AuthViewModel.register({ name, email, role, password });

        if (result.success) {
            alert("Registration successful");
            navigate('/login');

        } else {
            alert(`Registration failed: ${result.message}`);
        }
    }

    return (
        <div className='bg-green-100 h-screen flex flex-col items-center'>
            <h1 className='text-center pt-32 text-3xl'>Register Page</h1>

            <div className='bg-blue-200 w-full mx-4 md:w-1/2 max-w-2xl mt-16 flex flex-col gap-4 px-8 py-4 rounded-2xl'>
                <label htmlFor="email" className='flex flex-col gap-1'>
                    <div className='text-lg'>Name:</div>
                    <input
                        type="text"
                        id='name'
                        placeholder='Enter your name'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    />
                </label>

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

                <label htmlFor="role" className='flex flex-col gap-1'>
                    <div className='text-lg'>Role:</div>
                    <select
                        id='role'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    >
                        <option value='user'>User</option>
                        <option value='admin'>Admin</option>
                    </select>
                </label>

                <label htmlFor="password" className='flex flex-col gap-1'>
                    <div className='text-lg'>Password:</div>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        id='password'
                        placeholder='Enter your password'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    />
                </label>

                <label htmlFor="confirm-password" className='flex flex-col gap-1'>
                    <div className='text-lg'>Confirm Password:</div>
                    <input
                        type={showPassword ? 'text' : 'password'}
                        id='confirmPassword'
                        placeholder='Enter your password again'
                        onChange={handleChange}
                        className='px-4 py-2 border rounded-xl text-black bg-white'
                    />
                </label>

                <label htmlFor='show-password' className='flex items-center gap-2'>
                    <input
                        type='checkbox'
                        id='show-password'
                        checked={showPassword}
                        onChange={() => setShowPassword(!showPassword)}
                    />
                    <div className='text-lg'>Show Passwords</div>
                </label>

                <button
                    onClick={handleSubmit}
                    className='bg-blue-700 text-white px-4 py-2 mt-4 rounded-2xl'
                >
                    Register
                </button>
            </div >
        </div >
    )
}

export default RegisterView
