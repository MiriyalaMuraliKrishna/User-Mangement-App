import { useActionState, useEffect } from "react"

export default function Dashboard() {
    const intialState = {
        name: '',
        email: '',
        statusme: '',
        joined: '',
        role: '',
        errors: {}
    }
    const [state, formAction, isPending] = useActionState(submitHandler, intialState);

    function submitHandler(prevState, formData) {
        const name = formData.get('name');
        const email = formData.get('email');
        const statusme = formData.get('status');
        const role = formData.get('role');
        const joined = formData.get('joined');
        const errors = {}
        if (!name) {
            errors.name = 'Please enter name'
        }
        if (!email) {
            errors.email = 'Please enter email'
        }
        if (!statusme) {
            errors.statusme = 'Please select status'
        }
         if (!role) {
            errors.role = 'Please select a role'
         }
          if (!joined) {
            errors.joined = 'Please select a Date'
        }
        if (Object.keys(errors).length) {
            return {errors: errors}
        }
        return {...state, name, email, role, statusme, joined, errors:''};

    }
    useEffect(function () {
        if(!state.name) return
            fetch('http://localhost:5002/', {
                method: 'POST',
                headers: {
                   'Content-Type': 'application/json'
               },
                body: JSON.stringify(state)
            }).then((res) => {
                     if(!res.ok) throw new Error('Server error ' + res.status)
            }).catch((e) => {
                console.error('Server is not running:', e.message)
            })
       
},[state])


    return <div className="dashboard">
        <h1>Dashboard page</h1>

        <form action={formAction} className="add-user-form dashboard-form">
            <div className="add-user-header">
                <h3>Please Create a Account</h3>
                <p>Enter your name and email to get started.</p>
            </div>

            <div className="add-user-grid">
                <div className="field">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" placeholder="John Doe" />
                    <span className="error">{state.errors.name && state.errors.name}</span>
                </div>

                <div className="field">
                    <label htmlFor="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="john@example.com" />
                    <span className="error">{state.errors.email && state.errors.email}</span>

                </div>

                <div className="field">
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status" defaultValue="">
                        <option value="" disabled>Select status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>
                    <span className="error">{state.errors.statusme && state.errors.statusme}</span>
                </div>

                <div className="field">
                    <label htmlFor="joined">Joined</label>
                    <input type="date" id="joined" name="joined" />
                    <span className="error">{state.errors.joined && state.errors.joined}</span>
                </div>

                <div className="field">
                    <label htmlFor="role">Role</label>
                    <select id="role" name="role" defaultValue="">
                        <option value="" disabled>Select role</option>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="user">User</option>
                    </select>
                    <span className="error">{state.errors.role && state.errors.role}</span>
                </div>
            </div>

            <div className="add-user-actions">
                <button type="submit" disabled={isPending} className="btn btn-primary">{ isPending ? 'test' : 'Create Account' }</button>
            </div>
            {!state.errors && <span>Account created successfully</span>}
        </form>
    </div>
}
