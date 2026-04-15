import { useState } from 'react'
import axios from 'axios'
import {API_URL, URL} from '../src/config'

function ForgotPassword() {
    const [email, setEmail] = useState('')

    const handleSend = async () => {
        try {
            await axios.post(`${API_URL}/User/forgotpassword?email=${email}`)
            alert("Reset link sent to email")
        }
        catch {
            alert("User not found")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Forgot Password</h2>

                        <input
                            className="form-control mb-3"
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <button className="btn btn-primary w-100" onClick={handleSend}>
                            Send Reset Link
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassword