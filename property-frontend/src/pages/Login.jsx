import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {API_URL,URL}from "../src/config";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    let valid = true;

    setEmailError("");
    setPasswordError("");

    if (!email) {
      setEmailError("Email Required");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password Required");
      valid = false;
    }

    if (!valid) return;

    try {
      const res = await axios.post(`${API_URL}/User/login`, {
        email,
        password,
      });

      localStorage.setItem("userid", res.data.userid);
      localStorage.setItem("name", res.data.name);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("profilePic", res.data.profilePic)

      navigate("/dashboard");
    } catch {
      alert("Invalid Login");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Login</h2>

            <input
              className={`form-control ${emailError ? "is-invalid" : ""}`}
              placeholder="Enter Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="text-danger mb-3">{emailError}</div>

            <input
              type="password"
              className={`form-control ${passwordError ? "is-invalid" : ""}`}
              placeholder="Enter Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="text-danger mb-3">{passwordError}</div>

            <button className="btn btn-primary w-100" onClick={handleLogin}>
              Login
            </button>

            <div className="text-center mt-3">
              <Link to="/register">Create new account</Link>
            </div>
            <div className="text-center mt-2">
              <Link to="/forgotpassword">Forgot Password?</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
