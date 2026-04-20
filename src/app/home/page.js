'use client';
import { useState, useEffect } from 'react';

export default function UserCRUD() {
  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [editId, setEditId] = useState(null); // Track if we are editing a user

  // 1. READ: Fetch users on load
  const fetchUsers = async () => {
    const res = await fetch('/api/user');
    const result = await res.json();
    if (result.success) setUsers(result.data);
  };

  useEffect(() => { fetchUsers(); }, []);

  // 2. CREATE or UPDATE: Handle Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? 'PUT' : 'POST';
    const url = editId ? `/api/user/${editId}` : '/api/user';

    const res = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      setFormData({ name: '', email: '' });
      setEditId(null);
      fetchUsers(); // Refresh the list
    }
  };

  // 3. DELETE: Remove user
  const handleDelete = async (id) => {
    if (confirm('Delete this user?')) {
      await fetch(`/api/user/${id}`, { method: 'DELETE' });
      fetchUsers();
    }
  };

  // 4. PREPARE UPDATE: Fill form with user data
  const startEdit = (user) => {
    setEditId(user._id);
    setFormData({ name: user.name, email: user.email });
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto' }}>
      <h1>Notes App</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <input 
          type="text" placeholder="Title" required
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
          type="text" placeholder="Description" required
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <button type="submit">{editId ? 'Update' : 'Add'} Note</button>
        {editId && <button onClick={() => {setEditId(null); setFormData({name:'', email:''})}}>Cancel</button>}
      </form>

      {/* LIST */}
      <table border="1" cellPadding="10" style={{ width: '100%', textAlign: 'left' }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>
                <button onClick={() => startEdit(user)}>Edit</button>
                <button onClick={() => handleDelete(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
