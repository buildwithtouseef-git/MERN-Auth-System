import { useState } from 'react';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');
    const handleLogin = async (e) => {
        e.preventDefault();
        setErrors({});
        setSuccess('');
        setLoading(true);

        try {
            if (!email || !password) {
                setLoading(false);
                setErrors({ general: 'Please fill all fields' });
                return;
            }

            const response = await fetch('http://localhost:5000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors({ general: data.message || 'Login failed' });
                return;
            }

            localStorage.setItem("token", data.token);

            setSuccess('Login successful');
            setEmail('');
            setPassword('');

        } catch {
            setErrors({ general: 'Network error' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>Welcome Back</h1>
                <p className="subtext">Login to your account</p>

                {errors.general && <div className="error">{errors.general}</div>}
                {success && <div className="success"> {success} </div>}
                <form onSubmit={handleLogin} className="form">

                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email address"
                    />

                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                    />

                    <button disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

                <p className="bottom-text">
                    Don't have an account? <a href="/">Sign up</a>
                </p>

            </div>
        </div>
    );
}

export default Login;