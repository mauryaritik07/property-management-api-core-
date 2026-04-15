import { Link, useNavigate } from 'react-router-dom'
import { API_URL, URL } from '../src/config' 

function Dashboard() {
    const navigate = useNavigate()

    const username = localStorage.getItem("name")
    const profilePic = localStorage.getItem("profilePic")

    const handleLogout = () => {
        localStorage.removeItem("userid")
        localStorage.removeItem("name")
        localStorage.removeItem("profilePic")

        navigate("/")
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow p-4 text-center">

                        <h2 className="mb-4">Dashboard</h2>

                        {profilePic && (
                            <div className="mb-3">
                                <img
                                    src={`${URL}/uploads/${profilePic}`}
                                    width="120"
                                    height="120"
                                    className="rounded-circle"
                                />
                            </div>
                        )}

                        <p className="mb-4 fs-5">
                            <strong>Welcome, {username}</strong>
                        </p>

                        <Link to="/manageprofile" className="btn btn-primary mb-3 w-100">
                            Manage Profile
                        </Link>

                        <Link to="/propertytable" className="btn btn-success mb-3 w-100">
                            Manage Properties
                        </Link>

                        <Link to="/changepassword" className="btn btn-warning mb-3 w-100">
                            Change Password
                        </Link>

                        <button
                            className="btn btn-danger w-100"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard