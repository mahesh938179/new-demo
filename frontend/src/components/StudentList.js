import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFiltered] = useState([]);

  useEffect(() => {
    axios.get('/api/students')
      .then(res => {
        setStudents(res.data.students);
        setFiltered(res.data.students);
      })
      .catch(() => alert('Failed to fetch students'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setFiltered(students.filter(s =>
      s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
    ));
  }, [searchTerm, students]);

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      axios.delete(`/api/students/${id}`)
        .then(() => {
          setStudents(students.filter(s => s._id !== id));
          alert('Student deleted successfully');
        })
        .catch(() => alert('Failed to delete student'));
    }
  };

  if (loading) return <div className="loading">Loading students...</div>;

  return (
    <div className="container student-list-container">
      <div className="list-header mb-3 d-flex flex-column flex-md-row justify-content-between align-items-md-center">
        <h2>All Students ({filteredStudents.length})</h2>
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-2">
          <input type="text" placeholder="Search by name, ID, or email..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="form-control" style={{minWidth:'250px'}} />
          <Link to="/students/new" className="btn btn-primary">Add New Student</Link>
        </div>
      </div>

      {filteredStudents.length ? (
        <div className="table-responsive">
          <table className="table table-striped table-hover table-bordered mb-0">
            <thead>
              <tr>
                {['Student ID','Name','Email','Age','Grade','Course','Phone','Actions'].map(h => <th key={h}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map(s => (
                <tr key={s._id}>
                  <td>{s.studentId}</td>
                  <td>{s.firstName} {s.lastName}</td>
                  <td>{s.email}</td>
                  <td>{s.age}</td>
                  <td>{s.grade}</td>
                  <td>{s.course}</td>
                  <td>{s.phone}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link to={`/students/edit/${s._id}`} className="btn btn-sm btn-warning">Edit</Link>
                      <button onClick={() => handleDelete(s._id, `${s.firstName} ${s.lastName}`)} className="btn btn-sm btn-danger">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="no-data alert alert-warning">
          {searchTerm ? `No students found matching "${searchTerm}"` : 'No students found.'} 
          {!searchTerm && <Link to="/students/new" className="btn btn-primary ms-3">Add Your First Student</Link>}
        </div>
      )}
    </div>
  );
}

export default StudentList;
