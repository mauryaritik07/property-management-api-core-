import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {API_URL, URL} from "../src/config";

function PropertyTable() {
  const role = localStorage.getItem("role");
  const username = localStorage.getItem("name");
  const [properties, setProperties] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 5;

  const loadProperties = async () => {
    const res = await axios.get(`${API_URL}/Property/all`);
    setProperties(res.data);
  };

  useEffect(() => {
    loadProperties();
  }, []);
  const lastIndex = currentPage * recordsPerPage;
  const firstIndex = lastIndex - recordsPerPage;

  const filteredProperties = properties.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.city.toLowerCase().includes(search.toLowerCase()),
  );

  const records = filteredProperties.slice(firstIndex, lastIndex);

  const totalPages = Math.ceil(filteredProperties.length / recordsPerPage);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?",
    );

    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/Property/delete/${id}`);
        alert("Deleted successfully");
        loadProperties();
      } catch (error) {
        console.log(error);
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Property List</h2>
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Search by Title or City"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <table className="table table-bordered table-striped table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>City</th>
            <th>PropertyType</th>
            <th>Price</th>
            <th>Status</th>
            <th>Owner</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((p,index)=>(
              <tr key={p.propertyId}>
                <td className="text-start">{p.title}</td>
                <td className="text-start">{p.city}</td>
                <td className="text-start">{p.propertyType}</td>
                <td className="text-end">{p.price}</td>
                <td className="text-start">{p.status}</td>
                <td className="text-start">{p.ownerName}</td>
                <td>
                  <Link
                    to={`/propertydetails/${p.propertyId}`}
                    className="btn btn-info btn-sm me-2"
                  >
                    Details
                  </Link>

                  {role == "Admin" || p.ownerName === username ? (
                    <>
                      <Link
                        to={`/editproperty/${p.propertyId}`}
                        className="btn btn-primary btn-sm me-2"
                      >
                        Edit
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(p.propertyId)}
                      >
                        Delete
                      </button>
                    </>
                  ) : null}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      <div className="mt-3">
    <button
        className="btn btn-secondary me-2"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
    >
        Previous
    </button>

    <span>Page {currentPage} of {totalPages}</span>

    <button
        className="btn btn-secondary ms-2"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
    >
        Next
    </button>
</div>

      <div className="mt-3">
        <Link to="/addproperty" className="btn btn-success me-3">
          Add New Property
        </Link>

        <Link to="/dashboard" className="btn btn-secondary">
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default PropertyTable;
