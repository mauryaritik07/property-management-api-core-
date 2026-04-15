import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'
import {API_URL, URL} from '../src/config'

function AddProperty() {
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
        loadCountries()
    }, [])

    const loadCountries = async () => {
        const res = await axios.get(`${API_URL}/Property/countries`)
        setCountries(res.data)
    }

    const loadStates = async (countryId) => {
        const res = await axios.get(`${API_URL}/Property/states/${countryId}`)
        setStates(res.data)
    }

    const handleAdd = async () => {
        await axios.post(`${API_URL}/Property/add`, {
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
            description,
            createdbyuserid: Number(localStorage.getItem("userid"))
        })

        alert("Property Added Successfully")
        navigate("/propertytable")
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card shadow p-4">
                        <h2 className="text-center mb-4">Add Property</h2>

                        <input className="form-control mb-3" placeholder="Title"
                            onChange={(e) => setTitle(e.target.value)} />

                        <input className="form-control mb-3" placeholder="Address"
                            onChange={(e) => setAddress(e.target.value)} />

                        <select className="form-select mb-3"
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
                            onChange={(e) => setStateId(e.target.value)}>
                            <option value="">Select State</option>
                            {states.map((s) => (
                                <option key={s.state_id} value={s.state_id}>
                                    {s.stateName}
                                </option>
                            ))}
                        </select>

                        <input className="form-control mb-3" placeholder="Area"
                            onChange={(e) => setArea(e.target.value)} />

                        <input className="form-control mb-3" placeholder="City"
                            onChange={(e) => setCity(e.target.value)} />

                        <input className="form-control mb-3" placeholder="Property Type"
                            onChange={(e) => setPropertyType(e.target.value)} />

                        <input type="number" className="form-control mb-3" placeholder="Bedrooms"
                            onChange={(e) => setBedrooms(e.target.value)} />

                        <input type="number" className="form-control mb-3" placeholder="Bathrooms"
                            onChange={(e) => setBathrooms(e.target.value)} />

                        <input type="number" className="form-control mb-3" placeholder="Size Sqft"
                            onChange={(e) => setSizeSqft(e.target.value)} />

                        <input type="number" className="form-control mb-3" placeholder="Price"
                            onChange={(e) => setPrice(e.target.value)} />

                        <select className="form-select mb-3"
                            onChange={(e) => setStatus(e.target.value)}>
                            <option value="">Select Status</option>
                            <option value="Available">Available</option>
                            <option value="Sold">Sold</option>
                        </select>

                        <textarea className="form-control mb-3" rows="3"
                            placeholder="Description"
                            onChange={(e) => setDescription(e.target.value)} />

                        <button className="btn btn-success w-100 mb-3"
                            onClick={handleAdd}>
                            Add Property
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

export default AddProperty