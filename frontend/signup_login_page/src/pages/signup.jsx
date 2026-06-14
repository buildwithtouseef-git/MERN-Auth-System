import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Form from '../components/form';
import '../App.css';

function Signup() {

    const navigate = useNavigate();

    let [firstname, setFirstName] = useState('');
    let [lastname, setLastName] = useState('');
    let [email, setEmail] = useState('');
    let [password, setPassword] = useState('');
    let [confirmedpassword, setConfirmedPassword] = useState('');
    let [username, setUserName] = useState('');
    let [phonenumber, setPhoneNumber] = useState('');
    let [errors, setErrors] = useState({});
    let [success, setSuccess] = useState('');
    let [loading, setLoading] = useState(false);


    let handlesubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setSuccess('');
        setLoading(true);

        try {
            let newError = {};
            if (!firstname.trim()) {
                newError.firstname = "First name is required";
            }
            if (!lastname.trim()) {
                newError.lastname = "Last name is required";
            }
            if (!email.trim()) {
                newError.email = "Email is required"
            }
            if (!password.trim()) {
                newError.password = "Password is required"
            }
            if (!confirmedpassword.trim()) {
                newError.confirmedpassword = "Confirm Password is required"
            }

            if (Object.keys(newError).length > 0) {
                setErrors(newError);
                setLoading(false);
                return;
            }

            if (password !== confirmedpassword) {
                setErrors({
                    confirmedpassword: "Passwords do not match"
                });
                setLoading(false);
                return;
            }

            const response = await fetch('http://localhost:5000/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    firstname,
                    lastname,
                    email,
                    username,
                    phonenumber,
                    password,
                    confirmedpassword
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors({
                    general: data.message
                });

                setLoading(false);
                return;
            }

            setSuccess('Account created successfully');

            setFirstName('');
            setLastName('');
            setEmail('');
            setPassword('');
            setConfirmedPassword('');
            setUserName('');
            setPhoneNumber('');

            setTimeout(() => {
                navigate("/login");
            }, 1200);

        } catch {
            setErrors({
                general: 'Something went wrong'
            });
        }

        setLoading(false);
    };

    return (
        <div className="auth-page">
            <div className="auth-card">

                <h1>Create Account</h1>
                <p className="subtext">Join us and start your journey</p>

                {errors.general && <div className="error">{errors.general}</div>}
                {success && <div className="success">{success}</div>}

                <Form
                    firstname={firstname}
                    lastname={lastname}
                    username={username}
                    phonenumber={phonenumber}
                    email={email}
                    password={password}
                    confirmedpassword={confirmedpassword}
                    setFirstName={setFirstName}
                    setLastName={setLastName}
                    setUserName={setUserName}
                    setPhoneNumber={setPhoneNumber}
                    setEmail={setEmail}
                    setPassword={setPassword}
                    setConfirmedPassword={setConfirmedPassword}
                    handlesubmit={handlesubmit}
                    loading={loading}
                    errors={errors}
                />

                <p className="bottom-text">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Signup;