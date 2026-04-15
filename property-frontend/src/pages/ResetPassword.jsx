import { Navigate, redirect, useNavigate, useParams } from 'react-router-dom'
import { useState } from 'react'
import axios from 'axios'
import {API_URL, URL} from '../src/config'

function ResetPassword() {
    const navigate = useNavigate()
    const { token } = useParams()

    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [newPasswordError, setNewPasswordError] = useState('')
    const [confirmPasswordError, setConfirmPasswordError] = useState('')

    const handleReset = async () => {
        let valid = true

        setNewPasswordError('')
        setConfirmPasswordError('')

        if (!newPassword) {
            setNewPasswordError("New Password Required")
            valid = false
        }

        if (!confirmPassword) {
            setConfirmPasswordError("Confirm Password Required")
            valid = false
        }

        if (newPassword !== confirmPassword) {
            setConfirmPasswordError("Passwords do not match")
            valid = false
        }

        if (!valid) return

        try {
            await axios.post(`${API_URL}/User/resetpassword`, {
                token,
                newPassword,
                confirmPassword
            })

            alert("Password reset successful")
            navigate("/")
        }
        catch {
            alert("Token expired")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Reset Password</h2>

                        <input
                            type="password"
                            className={`form-control ${newPasswordError ? 'is-invalid' : ''}`}
                            placeholder="Enter New Password"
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

                        <button className="btn btn-success w-100" onClick={handleReset}>
                            Reset Password
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ResetPassword