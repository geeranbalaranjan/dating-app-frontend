import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const INTERESTS = [
    "Coffee", "Gym", "Study", "Partying", "Music",
    "Gaming", "Football", "Travel", "Foodie", "Art",
    "Hiking", "Photography"
];

const LAURIER_PROGRAMS = [
    {
        group: "Business & Economics",
        programs: ["Business Admin (BBA)", "Economics", "BBA / CS Double Degree", "BBA / Math Double Degree"]
    },
    {
        group: "Science & Technology",
        programs: ["Computer Science", "Data Science", "Health Sciences", "Kinesiology", "Biology", "Chemistry", "Psychology (BSc)", "Mathematics"]
    },
    {
        group: "Arts & Social Sciences",
        programs: ["Psychology (BA)", "Communication Studies", "Sociology", "Political Science", "Criminology", "English", "History", "Film Studies"]
    },
    {
        group: "Music & Creative",
        programs: ["Music (BMus)", "Music Therapy", "Community Music"]
    },
    {
        group: "Other",
        programs: ["Undeclared / General Arts", "Other"]
    }
];

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    const [formData, setFormData] = useState({
        // Step 1: Basic
        displayName: '',
        email: '',
        age: '',
        gender: '',
        genderPreference: '',
        // Step 2: Academic
        program: '',
        year: '1st Year',
        campus: 'Waterloo',
        // Step 3: Interests
        interests: [],
        relationshipGoal: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleInterestToggle = (tag) => {
        setFormData(prev => {
            const current = prev.interests;
            if (current.includes(tag)) {
                return { ...prev, interests: current.filter(t => t !== tag) };
            }
            if (current.length >= 10) return prev; // Max 10
            return { ...prev, interests: [...current, tag] };
        });
    };

    const isStepValid = () => {
        if (step === 1) {
            return (
                formData.displayName.trim() !== '' &&
                formData.email.trim() !== '' &&
                (formData.email.endsWith('@mylaurier.ca') || formData.email.endsWith('@wlu.ca')) &&
                formData.age !== '' &&
                parseInt(formData.age) >= 18 &&
                formData.gender !== '' &&
                formData.genderPreference !== ''
            );
        }
        if (step === 2) {
            return true;
        }
        if (step === 3) {
            return true;
        }
        return false;
    };

    const handleNext = () => {
        if (step < 3) {
            setStep(prev => prev + 1);
        } else {
            // Submit
            navigate('/dashboard');
        }
    };

    const handleBack = () => {
        if (step > 1) setStep(prev => prev - 1);
    };

    const progress = (step / 3) * 100;

    return (
        <div className="onboarding-page container" style={{ maxWidth: '550px', paddingTop: '4rem', paddingBottom: '6rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Welcome to GoldenMatch!</h1>
                <p style={{ fontSize: '1.1rem', color: '#666' }}>Let’s set up your profile to find your people.</p>
            </div>

            {/* Progress Bar */}
            <div className="progress-bar-container" style={{ marginBottom: '2rem', height: '6px', backgroundColor: '#f0f0f0' }}>
                <div className="progress-bar-fill" style={{ width: `${progress}%`, borderRadius: '10px' }}></div>
            </div>

            <div className="form-content" style={{
                backgroundColor: '#fff',
                padding: '3rem',
                borderRadius: '24px',
                boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
                border: '1px solid rgba(0,0,0,0.02)'
            }}>

                {/* Step 1: Basic Info */}
                {step === 1 && (
                    <div className="step-content animate-fade-in">
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>First things first</h2>
                        <p style={{ color: '#888', marginBottom: '2rem' }}>Tell us a bit about yourself.</p>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">My first name is</label>
                            <input
                                type="text"
                                name="displayName"
                                value={formData.displayName}
                                onChange={handleChange}
                                placeholder="e.g. Sarah"
                                className="form-input"
                            />
                            <p className="input-helper">This will be shown on your profile.</p>
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">My wlu email is</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="username@mylaurier.ca"
                                className="form-input"
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                            <div className="form-group">
                                <label className="input-label">I am</label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={handleChange}
                                    placeholder="20"
                                    min="18"
                                    className="form-input"
                                />
                            </div>
                            <div className="form-group">
                                <label className="input-label">My gender is</label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    className="form-select"
                                >
                                    <option value="">Select...</option>
                                    <option value="Woman">Woman</option>
                                    <option value="Man">Man</option>
                                    <option value="Non-binary">Non-binary</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '2rem' }}>
                            <label className="input-label">I'm interested in meeting</label>
                            <select
                                name="genderPreference"
                                value={formData.genderPreference}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="">Select preference...</option>
                                <option value="Women">Women</option>
                                <option value="Men">Men</option>
                                <option value="Everyone">Everyone</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Step 2: Academic Context */}
                {step === 2 && (
                    <div className="step-content animate-fade-in">
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Student Life</h2>
                        <p style={{ color: '#888', marginBottom: '2rem' }}>Show off your Golden Hawk colors.</p>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">My Major / Program</label>
                            <select
                                name="program"
                                value={formData.program}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="">Select your program...</option>
                                {LAURIER_PROGRAMS.map((group) => (
                                    <optgroup key={group.group} label={group.group}>
                                        {group.programs.map((prog) => (
                                            <option key={prog} value={prog}>{prog}</option>
                                        ))}
                                    </optgroup>
                                ))}
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">Current Year</label>
                            <select
                                name="year"
                                value={formData.year}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="1st Year">1st Year</option>
                                <option value="2nd Year">2nd Year</option>
                                <option value="3rd Year">3rd Year</option>
                                <option value="4th Year">4th Year</option>
                                <option value="5th+ Year">5th+ Year</option>
                                <option value="Grad Student">Grad Student</option>
                            </select>
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="input-label">My Campus</label>
                            <div className="campus-toggle-container">
                                {['Waterloo', 'Brantford'].map((campus) => (
                                    <div
                                        key={campus}
                                        className={`campus-option ${formData.campus === campus ? 'selected' : ''}`}
                                        onClick={() => setFormData({ ...formData, campus: campus })}
                                    >
                                        {campus}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Interests */}
                {step === 3 && (
                    <div className="step-content animate-fade-in">
                        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Vibe Check</h2>
                        <p style={{ color: '#888', marginBottom: '2rem' }}>What gets you out of bed (or keeps you in it)?</p>

                        <div className="form-group" style={{ marginBottom: '2.5rem' }}>
                            <label className="input-label" style={{ marginBottom: '1rem' }}>My Interests <span style={{ fontWeight: 'normal', color: '#999', fontSize: '0.9rem' }}>(Pick up to 5)</span></label>
                            <div className="tag-container">
                                {INTERESTS.map(tag => (
                                    <div
                                        key={tag}
                                        className={`interest-tag ${formData.interests.includes(tag) ? 'selected' : ''}`}
                                        onClick={() => handleInterestToggle(tag)}
                                    >
                                        {tag}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <label className="input-label">Right now, I'm looking for...</label>
                            <select
                                name="relationshipGoal"
                                value={formData.relationshipGoal}
                                onChange={handleChange}
                                className="form-select"
                            >
                                <option value="">Select your goal...</option>
                                <option value="Dating">Dating</option>
                                <option value="Friends">Friends</option>
                                <option value="Study Buddy">Study Buddy</option>
                                <option value="Something Casual">Something Casual</option>
                            </select>
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div style={{ marginTop: '3rem' }}>
                    <button
                        onClick={handleNext}
                        className="btn btn-primary"
                        disabled={!isStepValid()}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            fontSize: '1.1rem',
                            borderRadius: '50px',
                            opacity: isStepValid() ? 1 : 0.7,
                            cursor: isStepValid() ? 'pointer' : 'not-allowed',
                            marginBottom: '1rem'
                        }}
                    >
                        {step === 3 ? 'Complete Profile' : 'Continue'}
                    </button>

                    {step > 1 && (
                        <button
                            onClick={handleBack}
                            className="btn-text"
                            style={{ width: '100%', textAlign: 'center', background: 'none', border: 'none', cursor: 'pointer', color: '#888' }}
                        >
                            Go Back
                        </button>
                    )}

                    {step === 1 && (
                        <div style={{ textAlign: 'center', fontSize: '0.8rem', color: '#aaa', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                            Safe & Secure Campus Dating
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Onboarding;