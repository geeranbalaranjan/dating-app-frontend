import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MOCK_MATCHES = [
    { id: 1, name: "Sarah", lastMessage: "Hey! Are you in BBA too?", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" },
    { id: 2, name: "James", lastMessage: "Study session at the library?", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" },
];

const Matches = () => {
    const navigate = useNavigate();
    const [activeChat, setActiveChat] = useState(null);
    const [messageInput, setMessageInput] = useState('');
    const [chatHistory, setChatHistory] = useState([
        { sender: 'them', text: "Hey! Are you in BBA too?" }
    ]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!messageInput.trim()) return;
        setChatHistory([...chatHistory, { sender: 'me', text: messageInput }]);
        setMessageInput('');

        // Mock reply
        setTimeout(() => {
            setChatHistory(prev => [...prev, { sender: 'them', text: "That's awesome! We should clear paths sometime lol" }]);
        }, 1000);
    };

    if (activeChat) {
        return (
            <div className="chat-interface" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
                <header style={{ padding: '1rem', borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', background: '#fff' }}>
                    <button onClick={() => setActiveChat(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', marginRight: '1rem' }}>←</button>
                    <img src={activeChat.avatar} alt={activeChat.name} style={{ width: '40px', height: '40px', borderRadius: '50%', marginRight: '0.8rem', objectFit: 'cover' }} />
                    <h3 style={{ margin: 0 }}>{activeChat.name}</h3>
                </header>

                <div className="messages" style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: '#f8f9fa' }}>
                    {chatHistory.map((msg, idx) => (
                        <div key={idx} style={{
                            display: 'flex',
                            justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start',
                            marginBottom: '1rem'
                        }}>
                            <div style={{
                                background: msg.sender === 'me' ? 'var(--wlu-purple)' : 'white',
                                color: msg.sender === 'me' ? 'white' : 'black',
                                padding: '0.8rem 1.2rem',
                                borderRadius: '18px',
                                maxWidth: '70%',
                                boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
                            }}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid #eee', display: 'flex', gap: '0.5rem' }}>
                    <input
                        type="text"
                        value={messageInput}
                        onChange={e => setMessageInput(e.target.value)}
                        placeholder="Type a message..."
                        style={{ flex: 1, padding: '0.8rem', borderRadius: '24px', border: '1px solid #ddd' }}
                    />
                    <button type="submit" className="btn btn-primary" style={{ borderRadius: '50%', width: '45px', height: '45px', padding: 0 }}>➤</button>
                </form>
            </div>
        );
    }

    return (
        <div className="matches-page container" style={{ maxWidth: '600px', paddingTop: '1rem' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ margin: 0 }}>Messages</h1>
                <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'var(--wlu-purple)', fontWeight: 'bold' }}>To Dashboard →</button>
            </header>

            <div className="matches-list">
                {MOCK_MATCHES.map(match => (
                    <div
                        key={match.id}
                        onClick={() => setActiveChat(match)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '1rem',
                            borderBottom: '1px solid #f0f0f0',
                            cursor: 'pointer',
                            transition: 'background 0.2s'
                        }}
                    >
                        <img src={match.avatar} alt={match.name} style={{ width: '60px', height: '60px', borderRadius: '50%', marginRight: '1rem', objectFit: 'cover' }} />
                        <div style={{ flex: 1 }}>
                            <h3 style={{ margin: '0 0 0.3rem', fontSize: '1.1rem' }}>{match.name}</h3>
                            <p style={{ margin: 0, color: '#666', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{match.lastMessage}</p>
                        </div>
                        <span style={{ color: '#ccc' }}>›</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Matches;
