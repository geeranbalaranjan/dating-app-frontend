import React from 'react';

const ProfileCard = ({ profile, onOptionsClick }) => {
    if (!profile) return null;

    return (
        <div className="profile-card">
            {/* Options Button */}
            <button
                className="options-btn"
                onClick={onOptionsClick}
                aria-label="Options"
                title="Report/Block"
            >
                ⋮
            </button>

            <img
                src={profile.imageUrl || 'https://via.placeholder.com/400x600?text=Student+Photo'}
                alt={profile.name}
                className="profile-image"
            />

            <div className="profile-overlay">
                <div className="profile-header">
                    <h2 className="profile-name">{profile.name}, {profile.age}</h2>
                    {profile.verified && (
                        <span className="verified-badge" title="Verified WLU Student" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#388e3c', borderRadius: '50%', width: '18px', height: '18px', marginLeft: '0.5rem' }}>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </span>
                    )}
                </div>

                <p className="profile-academic">
                    {profile.program} • {profile.year}
                </p>

                {/* Interest Tags */}
                {profile.interests && profile.interests.length > 0 && (
                    <div className="profile-tags">
                        {profile.interests.map((tag, idx) => (
                            <span key={idx} className="profile-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                )}

                <p className="profile-bio">
                    {profile.bio}
                </p>
            </div>
        </div>
    );
};

export default ProfileCard;
