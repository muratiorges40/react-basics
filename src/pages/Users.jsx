
import React, { useState, useEffect } from 'react'
import AddUserForm from '../components/users/AddUserForm'
import UserList from '../components/users/UserLIst'

function Users() {
    const [users, setUsers] = useState([])

    const getUsers = () => {
        fetch('http://localhost:3001/user')
            .then(response => response.json())
            .then(data => setUsers(data))
    }

    useEffect(() => {
        getUsers()
    }, [])          

    const UpdateUser = (name, email) => {
        fetch(`http://localhost:3001/user/${name.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email })
        })
            .then(response => response.json())
            .then(updatedUser => {
                setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user));
                setEditUser(null);
            });
    };

    return (
        <div className="container">
            <AddUserForm getUsers={getUsers} />
            {editUser && (
                <EditUserForm
                    key={editUser.id}
                    user={editUser}
                    onUpdate={UpdateUser}
                    onCancel={() => setEditUser(null)}
                />
            )}
            {
                <UserList
                users={users}
                onEdit={setEditUser}
            />}
        </div>
    )
}

export default Users

   
