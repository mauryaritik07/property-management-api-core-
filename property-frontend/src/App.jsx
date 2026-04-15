import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import PropertyTable from './pages/PropertyTable'
import ChangePassword from './pages/ChangePassword'
import ProtectedRoute from './pages/ProtectedRoute'
import PropertyDetails from './pages/PropertyDetails'
import EditProperty from './pages/EditProperty'
import AddProperty from './pages/AddProperty' 
import ManageProfile from './pages/ManageProfile'  
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
                <Route path="propertytable" element={<ProtectedRoute> <PropertyTable /> </ProtectedRoute>} />
                <Route path="/changepassword" element={<ProtectedRoute> <ChangePassword /> </ProtectedRoute>} />
                <Route path="/PropertyDetails/:id" element={<ProtectedRoute> <PropertyDetails /> </ProtectedRoute>} />
                <Route path="/EditProperty/:id" element={<ProtectedRoute> <EditProperty /> </ProtectedRoute>} />
                <Route path="/AddProperty" element={<ProtectedRoute> <AddProperty /> </ProtectedRoute>} />      
                <Route path="/ManageProfile" element={<ProtectedRoute> <ManageProfile /></ProtectedRoute>}/> 
                <Route path="/forgotpassword" element={<ForgotPassword />} />
                <Route path="/resetpassword/:token" element={<ResetPassword />} />


            </Routes> 
        </BrowserRouter>
    )
}

export default App