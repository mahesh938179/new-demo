import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
function BikeList() {
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredBikes, setFilteredBikes] = useState([]);
  useEffect(() => {
    axios.get('/api/bikes')
      .then(res => {
        setBikes(res.data.bikes);
        setFilteredBikes(res.data.bikes);
      })
      .catch(err => {
        console.error(err);
        alert('Failed to fetch bikes');
      })
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    setFilteredBikes(bikes.filter(bike =>
      bike.bikeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bike.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bike.bikeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      bike.model.toLowerCase().includes(searchTerm.toLowerCase())
    ));
  }, [searchTerm, bikes]);
  const handleDelete = id => {
    const bikeName = bikes.find(b => b._id === id)?.bikeName || 'this bike';
    if (window.confirm(`Are you sure you want to delete ${bikeName}?`)) {
      axios.delete(`/api/bikes/${id}`)
        .then(() => {
          setBikes(bikes.filter(b => b._id !== id));
          alert('Bike deleted successfully');
        })
        .catch(err => {
          console.error(err);
          alert('Failed to delete bike');
        });
    }
  };
  if (loading) return <div className="loading">Loading bikes...</div>;
  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Bikes List</h2>
        <div>
          <input className="form-control me-2 d-inline-block" style={{width:'250px'}} 
            type="text" placeholder="Search bikes..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          <Link to="/bikes/new" className="btn btn-primary ms-2">Add New Bike</Link>
        </div>
      </div>
      {filteredBikes.length > 0 ? (
        <table className="table table-striped table-hover table-bordered">
          <thead>
            <tr>
              {['Bike ID','Name','Brand','Model','Year','Price','Color','Engine (CC)','Actions'].map(h => <th key={h}>{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {filteredBikes.map(bike => (
              <tr key={bike._id}>
                <td>{bike.bikeId}</td>
                <td>{bike.bikeName}</td>
                <td>{bike.brand}</td>
                <td>{bike.model}</td>
                <td>{bike.year}</td>
                <td>₹{bike.price?.toLocaleString()}</td>
                <td>{bike.color || 'N/A'}</td>
                <td>{bike.engineCC || 'N/A'}</td>
                <td>
                  <Link to={`/bikes/edit/${bike._id}`} className="btn btn-sm btn-outline-primary me-2">Edit</Link>
                  <button onClick={() => handleDelete(bike._id)} className="btn btn-sm btn-outline-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="alert alert-warning">
          {searchTerm ? `No bikes found matching "${searchTerm}"` : (
            <>
              No bikes found. <Link to="/bikes/new" className="btn btn-primary ms-2">Add Your First Bike</Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
export default BikeList;