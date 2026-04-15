import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function ChangePassword() {
    const navigate = useNavigate()

    const [oldPassword, setOldPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [oldPasswordError, setOldPasswordError] = useState('')
    const [newPasswordError, setNewPasswordError] = useState('')
    const [confirmPasswordError, setConfirmPasswordError] = useState('')

    const handleChangePassword = async () => {

        let valid = true

        setOldPasswordError('')
        setNewPasswordError('')
        setConfirmPasswordError('')

        if (!oldPassword) {
            setOldPasswordError("Old password required")
            valid = false
        }

        if (!newPassword) {
            setNewPasswordError("New password required")
            valid = false
        }

        if (newPassword !== confirmPassword) {
            setConfirmPasswordError("Passwords do not match")
            valid = false
        }

        if (!valid) return

        try {
            await axios.post("https://localhost:7141/api/User/changepassword", {
                userId: Number(localStorage.getItem("userid")),
                oldPassword,
                newPassword
            })

            alert("Password changed successfully")
            navigate("/dashboard")
        }
        catch {
            setOldPasswordError("Old password incorrect")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Change Password</h2>

                        <input
                            type="password"
                            className={`form-control ${oldPasswordError ? 'is-invalid' : ''}`}
                            placeholder="Old Password"
                            onChange={(e) => setOldPassword(e.target.value)}
                        />
                        <div className="text-danger mb-3">{oldPasswordError}</div>

                        <input
                            type="password"
                            className={`form-control ${newPasswordError ? 'is-invalid' : ''}`}
                            placeholder="New Password"
                            onChange={(e) => setNewPassword(e.target.value)}
                        />
                        <div className="text-danger mb-3">{newPasswordError}</div>

                        <input
                            type="password"
                            className={`form-control ${confirmPasswordError ? 'is-invalid' : ''}`}
                            placeholder="Confirm Password"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <div className="text-danger mb-3">{confirmPasswordError}</div>

                        <button
                            className="btn btn-primary w-100 mb-3"
                            onClick={handleChangePassword}
                        >
                            Change Password
                        </button>

                        <Link to="/dashboard" className="btn btn-secondary w-100">
                            Back to Dashboard
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ChangePassword