import { useState } from "react";

interface LoginFormProps {
    onLogin: (creds: { email: string; password: string }) => void;
}

export default function LoginForm({ onLogin }: LoginFormProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const validate = () => {
        if (!email.includes('@')) {
            setError('Invalid email');
            return false;
        }
        return true;
    };

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (validate()) {
            onLogin({ email, password });
            setError('');
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
            />
            <br />
            <input type="password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
            />
            <br />
            <button type="submit">Login</button>
            {error && <div role="alert">{error}</div>}
        </form>
    );
};
