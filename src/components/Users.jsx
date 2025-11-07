import React, { use } from 'react';
import { useState } from 'react';

const Users = ({ usersPromise }) => {
    const users = use(usersPromise);
    const [users, setUsers] = useState([]);

    console.log(users);

    const handleAddUser = (e) => {
        e.preventDefault();
        // Logic to add user will go here
        const form = e.target;
        const name = form.name.value;
        const email = form.email.value;
        const newUser = { name, email };
        fetch("http://localhost:3000/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(newUser),
        }
        ).then(res => res.json())
            .then(data => {
                console.log("User added:", data);
                const newUsers =[...users, data];
                setUsers(newUsers)
                e.target.reset();
            });
    }

    return (
        <div>
            <div>
                <h3>Add a user</h3>
                <form onSubmit={handleAddUser}>
                    <input name="name" type="text" />
                    <br />
                    <input type="email" name="email" id='' />
                    <br />
                    <button>Add User</button>
                </form>
            </div>
            <div>
                {
                    users.map(user => <p key={user.id}>{user.name} : {user.email}</p>)
                }
            </div>
        </div>
    );
};

export default Users;

