import React, { useState } from 'react';
import ProfileCard from '../components/ProfileCard';
import ActionControls from '../components/ActionControls';
import ReportModal from '../components/ReportModal';

const MOCK_PROFILES = [
    {
        id: 1,
        name: "Sarah",
        age: 20,
        program: "Business (BBA)",
        year: "3rd Year",
        bio: "Love Lazeez and late nights at the library. Looking for a study buddy or maybe more!",
        verified: true,
        imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
        interests: ["Coffee", "Gym", "Study"]
    },
    {
        id: 2,
        name: "Mike",
        age: 20,
        program: "Computer Science",
        year: "2nd Year",
        bio: "Just trying to survive CP264. Let's grab coffee at Williams.",
        verified: true,
        imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
        interests: ["Gaming", "Music", "Technology"]
    },
    {
        id: 3,
        name: "Jessica",
        age: 19,
        program: "Psychology",
        year: "2nd Year",
        bio: "Golden Hawk for life!",
        verified: true,
        imageUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
        interests: ["Photography", "Travel", "Art"]
    },
    {
        id: 4,
        name: "David",
        age: 22,
        program: "Kinesiology",
        year: "4th Year",
        bio: "Varsity athlete. Always down for a workout or a smoothie.",
        verified: true,
        imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80",
        interests: ["Gym", "Football", "Foodie"]
    }
];

const Dashboard = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [lastAction, setLastAction] = useState(null);
    const [showOptions, setShowOptions] = useState(false);
    const [showReportModal, setShowReportModal] = useState(false);
    const [animationClass, setAnimationClass] = useState('');

    const currentProfile = MOCK_PROFILES[currentIndex];

    const handleNext = () => {
        if (animationClass) return;
        setLastAction('Next');
        setAnimationClass('slide-out-left');
        advanceProfile();
    };


    const handleMatch = () => {
        if (animationClass) return;
        setLastAction('Match');
        setAnimationClass('slide-out-right');

        advanceProfile();
    };

    const handleBlock = () => {
        if (window.confirm(`Block ${currentProfile.name}? You won't see them again.`)) {
            setShowOptions(false);

            handleNext();
        }
    };

    const handleReport = () => {
        setShowOptions(false);
        setShowReportModal(true);
    };

    const submitReport = ({ reason, details }) => {
        console.log("Report submitted:", { target: currentProfile.name, reason, details });
        setShowReportModal(false);
        alert("Thanks for keeping our community safe. We've received your report.");
        handleNext();
    };

    const advanceProfile = () => {
        setShowOptions(false);
        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setLastAction(null);
            setAnimationClass('slide-in');


            setTimeout(() => {
                setAnimationClass('');
            }, 400);
        }, 400);
    };

    if (currentIndex >= MOCK_PROFILES.length) {
        return (
            <div className="container" style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <h2 style={{ color: 'var(--wlu-purple)' }}>You've seen everyone nearby!</h2>
                <p>Check back later for more Golden Hawks.</p>
                <button
                    onClick={() => window.location.href = '/matches'}
                    className="btn btn-primary"
                    style={{ marginTop: '1rem' }}
                >
                    Go to Matches
                </button>
            </div>
        );
    }

    return (
        <div className="dashboard-page" style={{ maxWidth: '600px', margin: '0 auto', paddingTop: '1rem', paddingBottom: '2rem', overflowX: 'hidden' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 1rem', marginBottom: '1rem' }}>
                <span style={{ color: '#39116e', fontWeight: 'bold', fontSize: '1.2rem' }}>GoldenMatch</span>
                <button
                    onClick={() => window.location.href = '/matches'}
                    style={{ cursor: 'pointer', fontSize: '1rem', border: 'none', background: 'none', color: 'var(--wlu-purple)', position: 'relative', fontWeight: 'bold' }}
                    title="Messaging Sessions"
                >
                    Messages
                    <span style={{
                        position: 'absolute', top: -2, right: -5,
                        width: '8px', height: '8px',
                        backgroundColor: 'var(--wlu-gold)', borderRadius: '50%'
                    }}></span>
                </button>
            </div>

            {/* Profile Card Stack */}
            <div className={animationClass} style={{ padding: '0 1rem', position: 'relative' }}>
                <ProfileCard
                    profile={currentProfile}
                    onOptionsClick={() => setShowOptions(!showOptions)}
                />

                {/* Options Menu Popover */}
                {showOptions && (
                    <div className="animate-fade-in" style={{
                        position: 'absolute',
                        top: '60px',
                        right: '30px',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                        zIndex: 20,
                        overflow: 'hidden'
                    }}>
                        <button
                            onClick={handleBlock}
                            style={{
                                display: 'block', width: '100%', padding: '0.8rem 1.5rem',
                                border: 'none', background: 'white', textAlign: 'left',
                                cursor: 'pointer', fontSize: '0.9rem', borderBottom: '1px solid #eee'
                            }}
                        >
                            Block User
                        </button>
                        <button
                            onClick={handleReport}
                            style={{
                                display: 'block', width: '100%', padding: '0.8rem 1.5rem',
                                border: 'none', background: 'white', textAlign: 'left',
                                cursor: 'pointer', fontSize: '0.9rem', color: '#dc3545'
                            }}
                        >
                            Report User
                        </button>
                    </div>
                )}
            </div>

            {/* Actions */}
            <ActionControls
                onNext={handleNext}
                onMatch={handleMatch}
                onBlock={handleBlock}
                onReport={handleReport}
            />

            {/* Action Feedback Overlay */}
            {lastAction && (
                <div className="animate-fade-in" style={{
                    position: 'fixed',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%) rotate(-10deg)',
                    background: lastAction === 'Match' ? 'var(--wlu-purple)' : '#dc3545',
                    color: 'white',
                    padding: '1rem 3rem',
                    borderRadius: '8px',
                    fontWeight: '900',
                    fontSize: '2rem',
                    zIndex: 100,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
                    border: '4px solid white',
                    textTransform: 'uppercase'
                }}>
                    {lastAction === 'Match' ? 'LIKE' : 'NEXT'}
                </div>
            )}

            {/* Safety Report Modal */}
            <ReportModal
                isOpen={showReportModal}
                onClose={() => setShowReportModal(false)}
                onSubmit={submitReport}
                targetName={currentProfile.name}
            />
        </div>
    );
}

export default Dashboard;
