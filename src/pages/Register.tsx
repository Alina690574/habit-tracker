
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

function Register() {
    const { signUp } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault()
        setMessage('')

        if (password !== confirmPassword) {
            setMessage('Passwords do not match!')
            return
        }

        if (password.length < 6) {
            setMessage('Password must be at least 6 characters.')
            return
        }

        setLoading(true)

        try {
            const { error } = await signUp(email, password)

            if (error) {
                setMessage(error.message)
            } else {
                setMessage('Registration successful! Check your email for confirmation.')
                setEmail('')
                setPassword('')
                setConfirmPassword('')
            }
        } catch {
            setMessage('Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div>
            <h1>Create Your Account</h1>
            <p>Join Habit Tracker and build better habits.</p>

            <form onSubmit={handleRegister}>
                <div>
                    <label>Email Address</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>

                {message && <p>{message}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Register'}
                </button>
            </form>
        </div>
    )
}

export default Register
