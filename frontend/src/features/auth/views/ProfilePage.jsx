import React, { useEffect, useState } from 'react'
import AuthViewModel from '../viewmodels/AuthViewModel'
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            const result = await AuthViewModel.fetchProfile();
            if (result.success) {
                setProfile(result.profile);
            }
            setLoading(false);
        }
        fetchProfile();
    }, []);

    if (!profile && !loading) {
        navigate('/login');
    }

    if (!profile && loading) {
        return (
            <div>Loading...</div>
        )
    }

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        navigate('/login');
    }

    return (
        <div className='w-full min-h-screen bg-gray-100 p-4'>
            <h1 className='text-2xl font-bold text-center mt-8'>
                Profile Page
            </h1>

            {profile && (
                <div className='p-4 border rounded-2xl w-1/3 mx-auto mt-8'>
                    <p><strong>Name:</strong> {profile.name}</p>
                    <p><strong>Email:</strong> {profile.email}</p>
                    <p><strong>Role:</strong> {profile.role}</p>
                    <p><strong>Joined:</strong> {new Date(profile.createdAt).toLocaleDateString()}</p>

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 text-white px-4 py-2 mt-4 rounded-2xl"
                    >
                        Logout
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProfilePage
