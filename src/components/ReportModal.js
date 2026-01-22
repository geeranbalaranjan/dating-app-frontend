import React, { useState } from 'react';

const ReportModal = ({ isOpen, onClose, onSubmit, targetName }) => {
    const [reason, setReason] = useState('');
    const [details, setDetails] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ reason, details });
    };

    const REPORT_REASONS = [
        "Inappropriate Content",
        "Harassment / Bullying",
        "Fake Profile / Spam",
        "Underage Student",
        "Other"
    ];

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Report {targetName}</h2>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>

                <p style={{ marginBottom: '1.5rem', color: '#666', fontSize: '0.9rem' }}>
                    Your report is anonymous. We will review this profile immediately.
                </p>

                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.8rem', fontWeight: 'bold' }}>Reason</label>
                        {REPORT_REASONS.map(r => (
                            <div
                                key={r}
                                className={`report-option ${reason === r ? 'selected' : ''}`}
                                onClick={() => setReason(r)}
                            >
                                <div style={{
                                    width: '16px', height: '16px', borderRadius: '50%',
                                    border: '2px solid var(--wlu-purple)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {reason === r && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--wlu-purple)' }}></div>}
                                </div>
                                {r}
                            </div>
                        ))}
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Additional Details (Optional)</label>
                        <textarea
                            value={details}
                            onChange={e => setDetails(e.target.value)}
                            placeholder="Please provide any relevant context..."
                            style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc', minHeight: '80px', fontFamily: 'inherit' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <button type="button" onClick={onClose} className="btn btn-outline" style={{ flex: 1 }}>Cancel</button>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ flex: 1, backgroundColor: '#dc3545' }}
                            disabled={!reason}
                        >
                            Submit Report
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReportModal;
