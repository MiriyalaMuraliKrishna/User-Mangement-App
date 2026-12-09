import { useState, useEffect } from "react";


// import data from './JSON/users.json';
// console.log(data)
// const initialUsers = []

export default function Users() {
  const [users, setUsers] = useState([])
  const [edit, setEdit] = useState(null)
  const [search, setSearch] = useState('')
  const [showAddForm, setShowAddForm] = useState(false)


    useEffect(function () {
      async function fetchData(params) {
        try {
          
          let res = await fetch('http://localhost:5002/', {
            method: 'GET',
          });
          if (!res) return;
          let data = await res.json();
         setUsers(data)
        }
        catch (e) {
          // console.log('Network Error', e.message)
          console.error('Failed to load users', e)
        } 
      }
      fetchData()
    }, [])
  
  
  
  


  // Filter only for display — never overwrite the real users list
  const visibleUsers = users.filter((ele) =>
    ele.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleEdit(id) {
    const editData = users.find((ele) => ele.id === id)
    setEdit(editData)
  }
  function handleChange(e) {
    setEdit({ ...edit, [e.target.name]: e.target.value })
  }
  function handleSave() {
    setUsers(users.map((u) => (u.id === edit.id ? edit : u)))
    setEdit(null)
  }
  async function handleDelete(id) {
    if (!window.confirm("Delete this user?")) return
    try {
      const res = await fetch(`http://localhost:5002/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error(await res.text())
      setUsers((prev) => prev.filter((ele) => ele.id !== id))
    } catch (e) {
      console.error('Failed to delete user', e)
      alert('Could not delete user')
    }
  }
  function handleSearch(e) {
    e.preventDefault();
    setSearch(new FormData(e.target).get('name'))
  }
  function handleFilter(e) {
    if(e.target.value === '') setSearch('')
    setSearch(e.target.value)
    
  }

  function toggleAddForm() {
    setShowAddForm((prev) => !prev)
  }

  function handleAddUser(e) {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newUser = {
      id: Date.now(),
      name: formData.get('name') || '',
      email: formData.get('email') || '',
      role: formData.get('role') || 'User',
      statusme: formData.get('status') || 'Active',
      joined: new Date().toISOString().slice(0, 10),
      lastActive: 'Just now'
    }
    setUsers((prev) => [newUser, ...prev])

    e.target.reset()
    setShowAddForm(false)

    

     async function fetchAddUser(newUser) {
        try {
          let res = await fetch('http://localhost:5002/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newUser)
          });
        }
        catch (e) {
          // console.log('Network Error', e.message)
          console.error('Failed to Add users', e)
        } 
      }
      fetchAddUser(newUser)

  }


    return <div className="article">
      <button type="button" className="btn btn-primary add-user-btn" onClick={toggleAddForm}>
        <span className="btn-plus">+</span> Add a User
      </button>

      {showAddForm && (
        <form className="add-user-form" onSubmit={handleAddUser}>
          <div className="add-user-header">
            <h3>Add New User</h3>
            <p>Fill in the details below to create a new account.</p>
          </div>

          <div className="add-user-grid">
            <div className="field">
              <label htmlFor="add-name">Name</label>
              <input type="text" id="add-name" name="name" placeholder="Enter name" required />
            </div>

            <div className="field">
              <label htmlFor="add-email">Email</label>
              <input type="email" id="add-email" name="email" placeholder="Enter email" />
            </div>

            <div className="field">
              <label htmlFor="add-role">Role</label>
              <select id="add-role" name="role" defaultValue="User">
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="User">User</option>
                <option value="Moderator">Moderator</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="add-status">Status</label>
              <select id="add-status" name="status" defaultValue="Active">
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="add-user-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save User</button>
          </div>
        </form>
      )}

      <form className="search-form" role="search" onSubmit={handleSearch}>
        <label htmlFor="search-name" className="sr-only">Search users by name</label>
        <div className="search-field">
          <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="search-name"
            name="name"
            type="search"
            placeholder="Search users by name…"
            autoComplete="off"
            onChange={(e) => handleFilter(e)}
          />
        </div>
        <button type="submit" className="btn btn-secondary">Search</button>
        {search && (
          <span className="search-meta">
            {visibleUsers.length} result{visibleUsers.length === 1 ? '' : 's'} for “{search}”
          </span>
        )}
      </form>
      {
        
        edit && (
        <div className="edit-form">
          <input name="name" value={edit.name} onChange={handleChange} />
          <select name="role" value={edit.role} onChange={handleChange}>
            <option>Admin</option>
            <option>Editor</option>
            <option>Moderator</option>
            <option>User</option>
          </select>
          <select name="status" value={edit.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEdit(null)}>Cancel</button>
        </div>
      )}
      <table>
        <tbody> 
        <tr>
                <th>Sno</th>
                <th>Users</th>
                <th>Roles</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Activitie</th>
            </tr>
            {
               visibleUsers.map((ele) => (
                 <tr key={ele.id}>
                   <td>{ele.id}</td>
                        <td>{ele.name}</td>
                        <td>{ele.role}</td>
                       {/* <td><span className={`status ${ele.status?.toLowerCase()??'unknown'}`>{ele.status}</span></td> */}
                   <td>
  <span className={`status ${ele.statusme?.toLowerCase() ?? 'unknown'}`}>
    {ele.statusme}
  </span>
</td>

                        <td>{ele.joined}</td>
                        <td>
                            <span className="action-icons">
                                <svg onClick={()=>handleEdit(ele.id)} title="Edit" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: "pointer", marginRight: 10 }}>
                                    <path d="M12 20h9" />
                                    <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                                </svg>
                                <svg onClick={()=>handleDelete(ele.id)} title="Delete" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="crimson" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: "pointer" }}>
                                    <polyline points="3 6 5 6 21 6" />
                                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                    <path d="M10 11v6M14 11v6" />
                                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                                </svg>
                            </span>
                        </td>
                    </tr>
                ))
          }
          </tbody>
        </table>
    </div>
}