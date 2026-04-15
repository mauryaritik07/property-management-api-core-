import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {API_URL, URL} from "../src/config";

function ManageProfile() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [address, setAddress] = useState('');
    const [file, setFile] = useState(null);
    const [profilePic, setProfilePic] = useState('');

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        const id = localStorage.getItem("userid");

        const res = await axios.get(`${API_URL}/User/profile/${id}`);

        setName(res.data.name);
        setEmail(res.data.email);
        setPhone(res.data.phone);
        setAddress(res.data.address);
        setProfilePic(res.data.profilePic);
    };

    const handleUpload = async () => {
        const formData = new FormData();
        formData.append("file", file);

        const uploadRes = await axios.post(
            `${API_URL}/User/upload`,
            formData
        );

        await axios.post(
            `${API_URL}/User/saveprofilepic?userId=${localStorage.getItem("userid")}&fileName=${uploadRes.data}`
        );
        localStorage.setItem("profilePic", uploadRes.data)
        setProfilePic(uploadRes.data) 


        alert("Profile picture uploaded");

        loadProfile();
    };

    const handleUpdate = async () => {
        await axios.put(`${API_URL}/User/updateprofile`, {
            userId: localStorage.getItem("userid"),
            name,
            phone,
            address
        });

        alert("Profile Updated Successfully");
        navigate("/dashboard");
    };

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">Manage Profile</h2>

                        {profilePic && (
                            <div className="text-center mb-3">
                                <img
                                    src={`https://localhost:7141/uploads/${profilePic}`}
                                    width="120"
                                    height="120"
                                    className="rounded-circle"
                                />
                            </div>
                        )}

                        <input
                            className="form-control mb-3"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />

                        <input
                            className="form-control mb-3"
                            value={email}
                            readOnly
                        />

                        <input
                            className="form-control mb-3"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />

                        <input
                            className="form-control mb-3"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />

                        <input
                            type="file"
                            className="form-control mb-3"
                            onChange={(e) => setFile(e.target.files[0])}
                        />

                        <button
                            className="btn btn-info w-100 mb-3"
                            onClick={handleUpload}
                        >
                            Upload Profile Picture
                        </button>

                        <button
                            className="btn btn-primary w-100 mb-3"
                            onClick={handleUpdate}
                        >
                            Update Profile
                        </button>

                        <Link to="/dashboard" className="btn btn-secondary w-100">
                            Back to Dashboard
                        </Link>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ManageProfile;