import React from 'react'
import { Link } from 'react-router-dom'

const homeView = () => {
    return (
        <div className='w-1/2 mx-auto flex flex-col gap-4 justify-center'>
            <Link to="/login" className='text-blue-100 bg-blue-700 text-center px-4 py-2 mt-32'>
                Go to Login
            </Link>

            <Link to="/register" className='text-green-100 bg-green-700 text-center px-4 py-2'>
                Go to Register
            </Link>

            <Link to="/profile" className='text-green-100 bg-red-700 text-center px-4 py-2'>
                Go to Profile
            </Link>
        </div>
    )
}

export default homeView
