import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard({ user }) {
  const [stats, setStats] = useState({ totalStudents: 0, recentStudents: [], totalBikes: 0, recentBikes: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [studentsRes, bikesRes] = await Promise.all([axios.get('/api/students'), axios.get('/api/bikes')]);
        const students = Array.isArray(studentsRes.data.students) ? studentsRes.data.students : [];
        const bikes = Array.isArray(bikesRes.data.bikes) ? bikesRes.data.bikes : [];
        setStats({ totalStudents: students.length, recentStudents: students.slice(-5).reverse(), totalBikes: bikes.length, recentBikes: bikes.slice(-5).reverse() });
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="container py-4">
      <h1 className="mb-4">Welcome to Student and Bike Management System</h1>
      <div className="card mb-4">
        <div className="card-body">
          <h2 className="h4">Hello, {user?.username}!</h2>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {user?.role}</p>
        </div>
      </div>

      <div className="row g-4 mb-4">
        {[{ label: 'Students', total: stats.totalStudents }, { label: 'Bikes', total: stats.totalBikes }].map(({ label, total }) => (
          <div key={label} className="col-md-6">
            <div className="card text-center">
              <div className="card-body">
                <h3 className="h5">Total {label}</h3>
                <p className="display-4 fw-bold text-primary mb-0">{total}</p>
              </div>
            </div>
          </div>
        ))}

        {[{ label: 'Students', add: '/students/new', view: '/students' }, { label: 'Bikes', add: '/bikes/new', view: '/bikes' }].map(({ label, add, view }) => (
          <div key={label} className="col-md-6">
            <div className="card">
              <div className="card-body">
                <h3 className="h5 mb-3">Quick Actions</h3>
                <div className="d-flex flex-column gap-2">
                  <Link to={add} className="btn btn-primary">Add New {label.slice(0, -1)}</Link>
                  <Link to={view} className="btn btn-secondary">View All {label}</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="row g-4 mb-4">
        <RecentList title="Recently Added Students" items={stats.recentStudents} fields={['studentId', 'firstName', 'lastName', 'email', 'grade']} linkPrefix="/students/edit/" noDataMessage="No students found. Add your first student" addLink="/students/new" />
        <RecentList title="Recently Added Bikes" items={stats.recentBikes} fields={['bikeId', 'bikeName', 'model', 'price']} linkPrefix="/bikes/edit/" noDataMessage="No bikes found. Add your first bike" addLink="/bikes/new" />
      </div>
    </div>
  );
}

function RecentList({ title, items, fields, linkPrefix, noDataMessage, addLink }) {
  if (!items.length) return <div className="col-md-6"><div className="card"><div className="card-body"><h3 className="h5 mb-3">{title}</h3><p className="text-muted mb-0">{noDataMessage}. <Link to={addLink}>Add your first</Link></p></div></div></div>;
  return (
    <div className="col-md-6">
      <div className="card">
        <div className="card-body">
          <h3 className="h5 mb-3">{title}</h3>
          <div className="table-responsive">
            <table className="table table-striped table-hover table-bordered mb-0">
              <thead><tr>{fields.map(f => <th key={f}>{f.charAt(0).toUpperCase() + f.slice(1).replace(/([A-Z])/g, ' $1')}</th>)}
                <th>Actions</th></tr></thead>
              <tbody>
                {items.map(i => (
                  <tr key={i._id}>
                    {fields.map(f => <td key={f}>{f === 'price' ? `₹${i[f]}` : f === 'firstName' ? `${i.firstName} ${i.lastName}` : i[f] || i._id}</td>)}
                    <td><Link to={`${linkPrefix}${i._id}`} className="btn btn-sm btn-warning">Edit</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
