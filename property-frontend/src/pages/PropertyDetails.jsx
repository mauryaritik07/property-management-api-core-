import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import {API_URL,URL} from '../src/config'

function PropertyDetails() {
    const { id } = useParams()
    const [property, setProperty] = useState(null)

    useEffect(() => {
        loadProperty()
    }, [])

    const loadProperty = async () => {
        const res = await axios.get(`${API_URL}/Property/${id}`)
        setProperty(res.data)
    }

    if (!property) {
        return <h3 className="text-center mt-5">Loading...</h3>
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Property Details</h2>

                        <p><strong>Title:</strong> {property.title}</p>
                        <p><strong>Address:</strong> {property.address}</p>
                        <p><strong>Area:</strong> {property.area}</p>
                        <p><strong>City:</strong> {property.city}</p>
                        <p><strong>State:</strong> {property.state}</p>
                        <p><strong>Country:</strong> {property.country}</p>
                        <p><strong>Bedrooms:</strong> {property.bedrooms}</p>
                        <p><strong>Bathrooms:</strong> {property.bathrooms}</p>
                        <p><strong>SizeSqft:</strong> {property.sizeSqft}</p>
                        <p><strong>Price:</strong> {property.price.toFixed(2)}</p>
                        <p><strong>Status:</strong> {property.status}</p>
                        <p><strong>Owner:</strong> {property.ownerName}</p>
                        <p><strong>Description:</strong> {property.description}</p>

                        <Link
                            to="/propertytable"
                            className="btn btn-secondary mt-3 w-100"
                        >
                            Back to Property Table
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PropertyDetails