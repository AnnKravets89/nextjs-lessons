import React from 'react';
import {IUser} from "@/models/UserModel";

const UsersPage = async () => {
    const users: IUser[] = await fetch('http://localhost:3000/users/api')
        .then(res => res.json());
    return (
        <div>
            {
                users.map((user: IUser) => (<div key={user.id}>{user.name}</div>))
            }
        </div>
    );
};

export default UsersPage;
