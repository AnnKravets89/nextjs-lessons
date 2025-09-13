import React from 'react';
import {IUser} from "@/models/UserModel";

const UsersPage = async () => {
    const users = await fetch('https://jsonplaceholder.typicode.com/users')
        .then( value => value.json());
    return (
        <div>
            {
                users.map((user: IUser) => (<div key={user.id}>{user.id}. {user.name}</div>))
            }
        </div>
    );
};

export default UsersPage;
