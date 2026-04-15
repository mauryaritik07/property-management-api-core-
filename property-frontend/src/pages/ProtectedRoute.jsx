import { Navigate } from 'react-router-dom'

function ProtectedRoute({ children })
{
    const userid = localStorage.getItem("userid")

    if (!userid) {
        return <Navigate to="/" />
    }
    return children
}

export default ProtectedRoute 


