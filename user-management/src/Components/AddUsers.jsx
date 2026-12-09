import { useState } from "react";



function AddUsers({setUsers}) {
  console.log(setUsers, 'props')
      const [showAddForm, setShowAddForm] = useState(false)
    
   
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
    // setUsers((prev) => [newUser, ...prev])

    e.target.reset()

    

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
  return
  <>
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

</>
}
export default AddUsers;