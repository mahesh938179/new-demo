import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
function BikeForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [formData, setFormData] = useState({bikeId:'',bikeName:'',brand:'',model:'',year:'',price:'',color:'',engineCC:''});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchingBike, setFetchingBike] = useState(false);
  useEffect(() => {
    if (isEditMode) {
      setFetchingBike(true);
      axios.get(`/api/bikes/${id}`)
        .then(res => setFormData(res.data.bike))
        .catch(err => {console.error(err);alert('Failed to fetch bike data');navigate('/bikes');})
        .finally(() => setFetchingBike(false));
    }
  }, [id]);
  const handleChange = e => {
    const {name,value} = e.target;
    setFormData(prev => ({...prev,[name]:value}));
    setErrors(prev => ({...prev,[name]:''}));
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.bikeId) newErrors.bikeId = 'Bike ID is required';
    if (!formData.bikeName) newErrors.bikeName = 'Bike name is required';
    if (!formData.brand) newErrors.brand = 'Brand is required';
    if (!formData.model) newErrors.model = 'Model is required';
    if (!formData.year) newErrors.year = 'Year is required';
    if (!formData.price) newErrors.price = 'Price is required';
    if (formData.year && (formData.year < 1900 || formData.year > new Date().getFullYear() + 1)) 
      newErrors.year = `Year must be between 1900 and ${new Date().getFullYear() + 1}`;
    if (formData.price && formData.price < 0) newErrors.price = 'Price must be positive';
    if (formData.engineCC && formData.engineCC < 0) newErrors.engineCC = 'Engine capacity must be positive';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      if (isEditMode) {
        await axios.put(`/api/bikes/${id}`, formData);
        alert('Bike updated successfully!');
      } else {
        await axios.post('/api/bikes', formData);
        alert('Bike added successfully!');
      }
      navigate('/bikes');
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || 'Failed to save bike. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  if (fetchingBike) return <div className="loading">Loading bike data...</div>;
  const fields = [
    {name:'bikeId',label:'Bike ID *',type:'text',disabled:isEditMode},
    {name:'bikeName',label:'Bike Name *',type:'text'},
    {name:'brand',label:'Brand *',type:'text'},
    {name:'model',label:'Model *',type:'text'},
    {name:'year',label:'Year *',type:'number'},
    {name:'price',label:'Price (₹) *',type:'number'},
    {name:'color',label:'Color',type:'text'},
    {name:'engineCC',label:'Engine Capacity (CC)',type:'number'}
  ];
  return (
    <div className="container">
      <div className="form-container">
        <h2>{isEditMode ? 'Edit Bike' : 'Add New Bike'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            {fields.map(f => (
              <div key={f.name} className="col-md-6">
                <label htmlFor={f.name} className="form-label">{f.label}</label>
                <input
                  type={f.type}
                  id={f.name}
                  name={f.name}
                  value={formData[f.name]}
                  onChange={handleChange}
                  disabled={f.disabled}
                  className={`form-control ${errors[f.name] ? 'is-invalid' : ''}`}
                />
                {errors[f.name] && <div className="invalid-feedback">{errors[f.name]}</div>}
              </div>
            ))}
          </div>
          <div className="d-flex gap-2 justify-content-end mt-3">
            <button type="button" onClick={() => navigate('/bikes')} className="btn btn-secondary">Cancel</button>
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? 'Saving...' : (isEditMode ? 'Update Bike' : 'Add Bike')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default BikeForm;