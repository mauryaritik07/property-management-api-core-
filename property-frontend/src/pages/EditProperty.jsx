import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'

function EditProperty() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [address, setAddress] = useState('')
    const [country_id, setCountryId] = useState('')
    const [state_id, setStateId] = useState('')
    const [area, setArea] = useState('')
    const [city, setCity] = useState('')
    const [propertyType, setPropertyType] = useState('')
    const [bedrooms, setBedrooms] = useState('')
    const [bathrooms, setBathrooms] = useState('')
    const [sizeSqft, setSizeSqft] = useState('')
    const [price, setPrice] = useState('')
    const [status, setStatus] = useState('')
    const [description, setDescription] = useState('')

    const [countries, setCountries] = useState([])
    const [states, setStates] = useState([])

    useEffect(() => {
        loadProperty()
        loadCountries()
    }, [])

    const loadCountries = async () => {
        const res = await axios.get("https://localhost:7141/api/Property/countries")
        setCountries(res.data)
    }

    const loadStates = async (countryId) => {
        const res = await axios.get(`https://localhost:7141/api/Property/states/${countryId}`)
        setStates(res.data)
    }

    const loadProperty = async () => {
        const res = await axios.get(`https://localhost:7141/api/Property/${id}`)

        setTitle(res.data.title)
        setAddress(res.data.address)
        setCountryId(res.data.country_id)
        setStateId(res.data.state_id)
        setArea(res.data.area)
        setCity(res.data.city)
        setPropertyType(res.data.propertyType)
        setBedrooms(res.data.bedrooms)
        setBathrooms(res.data.bathrooms)
        setSizeSqft(res.data.sizeSqft)
        setPrice(res.data.price)
        setStatus(res.data.status)
        setDescription(res.data.description)

        loadStates(res.data.country_id)
    }

    const handleUpdate = async () => {
        try {
            await axios.put(`https://localhost:7141/api/Property/${id}`, {
                title,
                address,
                country_id: Number(country_id),
                state_id: Number(state_id),
                area,
                city,
                propertyType,
                bedrooms: Number(bedrooms),
                bathrooms: Number(bathrooms),
                sizeSqft: Number(sizeSqft),
                price: Number(price),
                status,
                description
            })

            alert("Property updated successfully")
            navigate("/propertytable")
        }
        catch {
            alert("Update failed")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Edit Property</h2>

                        <input className="form-control mb-3"
                            value={title}
                            placeholder="Title"
                            onChange={(e) => setTitle(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={address}
                            placeholder="Address"
                            onChange={(e) => setAddress(e.target.value)}
                        />

                        <select className="form-select mb-3"
                            value={country_id}
                            onChange={(e) => {
                                setCountryId(e.target.value)
                                loadStates(e.target.value)
                            }}>
                            <option value="">Select Country</option>
                            {countries.map((c) => (
                                <option key={c.country_id} value={c.country_id}>
                                    {c.countryName}
                                </option>
                            ))}
                        </select>

                        <select className="form-select mb-3"
                            value={state_id}
                            onChange={(e) => setStateId(e.target.value)}>
                            <option value="">Select State</option>
                            {states.map((s) => (
                                <option key={s.state_id} value={s.state_id}>
                                    {s.stateName}
                                </option>
                            ))}
                        </select>

                        <input className="form-control mb-3"
                            value={area}
                            placeholder="Area"
                            onChange={(e) => setArea(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={city}
                            placeholder="City"
                            onChange={(e) => setCity(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={propertyType}
                            placeholder="Property Type"
                            onChange={(e) => setPropertyType(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={bedrooms}
                            placeholder="Bedrooms"
                            onChange={(e) => setBedrooms(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={bathrooms}
                            placeholder="Bathrooms"
                            onChange={(e) => setBathrooms(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={sizeSqft}
                            placeholder="Size Sqft"
                            onChange={(e) => setSizeSqft(e.target.value)}
                        />

                        <input className="form-control mb-3"
                            value={price}
                            placeholder="Price"
                            onChange={(e) => setPrice(e.target.value)}
                        />

                        <select className="form-select mb-3"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select Status</option>
                            <option value="Available">Available</option>
                            <option value="Sold">Sold</option>
                            <option value="Rented">Rented</option>
                        </select>

                        <textarea className="form-control mb-3"
                            rows="3"
                            value={description}
                            placeholder="Description"
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <button className="btn btn-primary w-100 mb-3"
                            onClick={handleUpdate}>
                            Update Property
                        </button>

                        <Link to="/propertytable" className="btn btn-secondary w-100">
                            Back to Property Table
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditProperty