import { useActionState, useEffect } from "react"

export function Profile() {
    let intialState = {
        file: null,
        errors: ''
    }
    const [state, formAction, isPending] = useActionState(handleSubmit, intialState)

    function handleSubmit(prevState, formData) {
        const file = formData.get('profile');

        if (!file.name) {
            return {
                ...prevState,
                errors: "Please select a photo before saving."
            }
        }
        return {
            ...prevState, file
        }
    }
    useEffect(function () {
        if(!state.file) return
        async function fetchProfile() {
            try {
                // console.log(state)
                const fileData = new FormData();
                fileData.append('profile', state.file)
          

                await fetch('http://localhost:5002/profile', {
                    method: 'POST',
                    // headers: { 'Content-Type': 'application/json' },
                    body: fileData
                });

            }
            catch (e) {
                // console.log('Network Error', e.message)
                console.error('Failed to Add Profile', e)
            }
        }
        fetchProfile()
    }, [state.file])

    // console.log(state)
    return <div className="dashboard">
        <h1>Our Store Profile</h1>
        <form action={formAction} className="add-user-form dashboard-form">
            <div className="add-user-header">
                <h3>Update Profile Photo</h3>
                <p>Add a photo so our provision store team can recognise you when you shop with us or receive a home delivery.</p>
            </div>

            <div className="field">
                <label htmlFor="profile">Select a photo</label>
                <input type="file" id="profile" name="profile" accept="image/*" />
            </div>
            <span className="errors">{state.errors && state.errors}</span>

            <div className="add-user-actions">
                <button type="submit" className="btn btn-primary">Save Photo</button>
            </div>
        </form>
    </div>
}
