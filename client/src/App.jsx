import { useState, useEffect } from "react";

function App() {
    const [serverStatus, setServerStatus] = useState('checking...');

    useEffect(() => {
        // Test la connexion
        fetch('http://localhost:5000/health')
            .then(res => res.json())
            .then(data => setServerStatus(data.message))
            .catch(() => setServerStatus('Server offline'))
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8">
            <div className="max-w-7xl mx-auto">
                <header className="text-center mb-12">
                    <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600 mb-4">
                        Crypto Dashboard
                    </h1>
                    <p className="text-gray-400">Real-time cryptocurrency analytics</p>
                    <div className="mt-4 text-sm">
                        Server: <span className="text-green-400">{serverStatus}</span>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Placeholder cards */}
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                            <div className="animate-pulse">
                                <div className="h-4 bg-slate-700 rounded w-1/2 mb-4"></div>
                                <div className="h-8 bg-slate-700 rounded w-3/4"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;