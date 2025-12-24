import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const USERS = [
    { username: "doctor1", password: "123", role: "doctor" },
    { username: "patient1", password: "123", role: "patient" },
    { username: "staff1", password: "123", role: "staff" },
];

export default function LoginPage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = () => {
        const user = USERS.find(
            (u) => u.username === username && u.password === password
        );

        if (!user) {
            setError("Invalid credentials");
            return;
        }

        if (user.role === "doctor") navigate("/doctor");
        else if (user.role === "patient") navigate("/patient");
        else if (user.role === "staff") navigate("/staff");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 w-full">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                {error && <p className="text-red-500 text-center mb-3">{error}</p>}

                <input
                    type="text"
                    placeholder="Username"
                    className="w-full p-3 border rounded-xl mb-4"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-3 border rounded-xl mb-4"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
                >
                    Login
                </button>
            </div>
        </div>
    );
}