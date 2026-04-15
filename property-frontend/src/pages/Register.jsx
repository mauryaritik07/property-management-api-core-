import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import {API_URL, URL} from '../src/config'

function Register() {
    const navigate = useNavigate()

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [nameError, setNameError] = useState('')
    const [emailError, setEmailError] = useState('')
    const [phoneError, setPhoneError] = useState('')
    const [addressError, setAddressError] = useState('')
    const [passwordError, setPasswordError] = useState('')
    const [confirmPasswordError, setConfirmPasswordError] = useState('')

    const [file, setFile] = useState(null)
    const [profilePic, setProfilePic] = useState('')

     const uploadImage = async () => {

        const formData = new FormData()
         
        formData.append("file", file)

        const res = await axios.post(
            `${API_URL}/api/User/uploadprofile`,
            formData
        )

        setProfilePic(res.data)
    } 

    const handleRegister = async () => {
        let valid = true 
        setNameError('')
        setEmailError('')
        setPhoneError('')
        setAddressError('')
        setPasswordError('')
        setConfirmPasswordError('')

        if(!name){
            setNameError("Name Required")
            valid = false
        }
        if(!email){
            setEmailError("Email Required")
            valid =false
        }
        if(!phone){
            setPhoneError("Phone Required")
            valid=false
        }
        if(!address){
            setAddressError("Address Required")
            valid=false
        }
        if(!password){
            setPasswordError("Password Required")
            valid = false 
        }
        if(!confirmPasswordError){
            setConfirmPasswordError("Confirm Password Required")
            valid = false
        
        }
        if(password !== confirmPassword){
            setConfirmPasswordError("Password must match")
            valid = false
        }

        if(!valid) return
        try {
            await axios.post(`${API_URL}/User/register`, {
                name,
                email,
                phone,
                address,
                password
            })

            alert("Registration Success")
            navigate("/")
        }
        catch {
            alert("Registration Failed")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Register Here</h2>

                        <input
                            className={`form-control ${nameError ? 'is-invalid' : ''}`}
                            placeholder="Enter Name"
                            onChange={(e) => setName(e.target.value)}
                        />
                        <div className="text-danger mb-3">{nameError}</div>

                        <input
                            className={`form-control ${emailError ? 'is-invalid' : ''}`}
                            placeholder="Enter Email"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <div className="text-danger mb-3">{emailError}</div>

                        <input
                            className={`form-control ${phoneError ? 'is-invalid' : ''}`}
                            placeholder="Enter Phone"
                            onChange={(e) => setPhone(e.target.value)}
                        />
                        <div className="text-danger mb-3">{phoneError}</div>

                        <input
                            className={`form-control ${addressError ? 'is-invalid' : ''}`}
                            placeholder="Enter Address"
                            onChange={(e) => setAddress(e.target.value)}
                        />
                        <div className="text-danger mb-3">{addressError}</div>

                         <input
                            className={`form-control ${passwordError ? 'is-invalid' : ''}`}
                            placeholder="Enter Password"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <div className="text-danger mb-3">{passwordError}</div>

                        <input
                            className={`form-control ${confirmPasswordError ? 'is-invalid' : ''}`}
                            placeholder="Enter Confirm Password"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        <div className="text-danger mb-3">{confirmPasswordError}</div>
 
                         <input
                            type="file"
                            onChange={(e) => setFile(e.target.files[0])}
                        /><br/> 

                        <button className="btn btn-success w-100" onClick={handleRegister}>
                            Register
                        </button>

                        <div className="text-center mt-3">
                            <Link to="/">Login</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Register