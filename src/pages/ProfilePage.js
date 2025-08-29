import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import './ProfilePage.css';

const ProfilePage = () => {
    const { user, loading } = useContext(AuthContext);

    if (loading) {
        return <div className="spinner-container"><Spinner /></div>;
    }

    if (!user) {
        return <p>Could not load user profile.</p>;
    }

    return (
        <div className="profile-page">
            <h1>My Profile</h1>
            <div className="profile-details">
                <p><strong>First Name:</strong> {user.firstName}</p>
                <p><strong>Last Name:</strong> {user.lastName}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Shipping Address:</strong> {user.shippingAddress || 'Not set'}</p>
            </div>
        </div>
    );
};

export default ProfilePage;