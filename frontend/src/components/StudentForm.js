// Filename: frontend/src/components/StudentForm.js
// StudentForm component - Form for adding and editing students

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get student ID from URL if editing
  const isEditMode = !!id; // Check if we're in edit mode

  // State for form data
  const [formData, setFormData] = useState({
    studentId: '',
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    grade: '',
    course: '',
    phone: '',
    address: {
      street: '',
      city: '',
      state: '',
      zipCode: ''
    }
  });

  // State for error and loading
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchingStudent, setFetchingStudent] = useState(false);

  // Fetch student data if in edit mode
  useEffect(() => {
    if (isEditMode) {
      fetchStudentData();
    }
  }, [id]);

  // Function to fetch student data for editing
  const fetchStudentData = async () => {
    setFetchingStudent(true);
    try {
      const response = await axios.get(`/api/students/${id}`);
      setFormData(response.data.student);
    } catch (error) {
      console.error('Error fetching student:', error);
      alert('Failed to fetch student data');
      navigate('/students');
    } finally {
      setFetchingStudent(false);
    }
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Check if it's an address field
    if (name.startsWith('address.')) {
      const addressField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [addressField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error for this field
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.studentId) newErrors.studentId = 'Student ID is required';
    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.age) newErrors.age = 'Age is required';
    if (!formData.grade) newErrors.grade = 'Grade is required';
    if (!formData.course) newErrors.course = 'Course is required';
    if (!formData.phone) newErrors.phone = 'Phone is required';

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Age validation
    if (formData.age && (formData.age < 1 || formData.age > 100)) {
      newErrors.age = 'Age must be between 1 and 100';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate form
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      if (isEditMode) {
        // Update existing student
        await axios.put(`/api/students/${id}`, formData);
        alert('Student updated successfully!');
      } else {
        // Create new student
        await axios.post('/api/students', formData);
        alert('Student added successfully!');
      }
      
      // Navigate back to students list
      navigate('/students');
    } catch (error) {
      console.error('Error saving student:', error);
      
      // Handle specific error messages
      if (error.response?.data?.message) {
        alert(error.response.data.message);
      } else {
        alert('Failed to save student. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle cancel
  const handleCancel = () => {
    navigate('/students');
  };

  if (fetchingStudent) {
    return <div className="loading">Loading student data...</div>;
  }

  return (
    <div className="container">
    <div className="form-container">
      <h2>{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>

      <form onSubmit={handleSubmit}>
  {/* Basic Information Section */}
  <div className="mb-4">
    <h3 className="mb-3">Basic Information</h3>
    
    <div className="row g-3 mb-3">
      <div className="col-md-6">
        <label htmlFor="studentId" className="form-label">Student ID *</label>
        <input
          type="text"
          id="studentId"
          name="studentId"
          value={formData.studentId}
          onChange={handleChange}
          className={`form-control ${errors.studentId ? 'is-invalid' : ''}`}
          placeholder="e.g., STD001"
        />
        {errors.studentId && <div className="invalid-feedback">{errors.studentId}</div>}
      </div>

      <div className="col-md-6">
        <label htmlFor="email" className="form-label">Email *</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          placeholder="student@example.com"
        />
        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
      </div>
    </div>

    <div className="row g-3 mb-3">
      <div className="col-md-6">
        <label htmlFor="firstName" className="form-label">First Name *</label>
        <input
          type="text"
          id="firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
          placeholder="John"
        />
        {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
      </div>

      <div className="col-md-6">
        <label htmlFor="lastName" className="form-label">Last Name *</label>
        <input
          type="text"
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
          placeholder="Doe"
        />
        {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
      </div>
    </div>

    <div className="row g-3">
      <div className="col-md-6">
        <label htmlFor="age" className="form-label">Age *</label>
        <input
          type="number"
          id="age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className={`form-control ${errors.age ? 'is-invalid' : ''}`}
          placeholder="18"
          min="1"
          max="100"
        />
        {errors.age && <div className="invalid-feedback">{errors.age}</div>}
      </div>

      <div className="col-md-6">
        <label htmlFor="phone" className="form-label">Phone *</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`form-control ${errors.phone ? 'is-invalid' : ''}`}
          placeholder="+1234567890"
        />
        {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
      </div>
    </div>
  </div>

  {/* Academic Information Section */}
  <div className="mb-4">
    <h3 className="mb-3">Academic Information</h3>
    
    <div className="row g-3">
      <div className="col-md-6">
        <label htmlFor="grade" className="form-label">Grade *</label>
        <input
          type="text"
          id="grade"
          name="grade"
          value={formData.grade}
          onChange={handleChange}
          className={`form-control ${errors.grade ? 'is-invalid' : ''}`}
          placeholder="e.g., 10th Grade, Year 3"
        />
        {errors.grade && <div className="invalid-feedback">{errors.grade}</div>}
      </div>

      <div className="col-md-6">
        <label htmlFor="course" className="form-label">Course/Major *</label>
        <input
          type="text"
          id="course"
          name="course"
          value={formData.course}
          onChange={handleChange}
          className={`form-control ${errors.course ? 'is-invalid' : ''}`}
          placeholder="e.g., Computer Science"
        />
        {errors.course && <div className="invalid-feedback">{errors.course}</div>}
      </div>
    </div>
  </div>

  {/* Address Section */}
  <div className="mb-4">
    <h3 className="mb-3">Address (Optional)</h3>
    
    <div className="mb-3">
      <label htmlFor="address.street" className="form-label">Street</label>
      <input
        type="text"
        id="address.street"
        name="address.street"
        value={formData.address.street}
        onChange={handleChange}
        className="form-control"
        placeholder="123 Main St"
      />
    </div>

    <div className="row g-3">
      <div className="col-md-4">
        <label htmlFor="address.city" className="form-label">City</label>
        <input
          type="text"
          id="address.city"
          name="address.city"
          value={formData.address.city}
          onChange={handleChange}
          className="form-control"
          placeholder="New York"
        />
      </div>

      <div className="col-md-4">
        <label htmlFor="address.state" className="form-label">State</label>
        <input
          type="text"
          id="address.state"
          name="address.state"
          value={formData.address.state}
          onChange={handleChange}
          className="form-control"
          placeholder="NY"
        />
      </div>

      <div className="col-md-4">
        <label htmlFor="address.zipCode" className="form-label">Zip Code</label>
        <input
          type="text"
          id="address.zipCode"
          name="address.zipCode"
          value={formData.address.zipCode}
          onChange={handleChange}
          className="form-control"
          placeholder="10001"
        />
      </div>
    </div>
  </div>

  {/* Form buttons */}
  <div className="d-flex gap-2 justify-content-end">
    <button 
      type="button" 
      onClick={handleCancel} 
      className="btn btn-secondary"
    >
      Cancel
    </button>
    <button 
      type="submit" 
      className="btn btn-primary" 
      disabled={loading}
    >
      {loading ? 'Saving...' : (isEditMode ? 'Update Student' : 'Add Student')}
    </button>
  </div>
</form>

    </div>
    </div>
  );
}

export default StudentForm;