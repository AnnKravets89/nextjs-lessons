import React from 'react';
import {IUser} from "@/models/UserModel";

const UsersPage = async () => {
    const users = await fetch('https://jsonplaceholder.typicode.com/users', {cache: 'no-cache'})
        .then( value => value.json());
    return (
        <div>
            <h2>{Date.now()}</h2>
            {

                users.map((user: IUser) => (<div key={user.id}>{user.id}. {user.name}</div>))
            }
        </div>
    );
};

export default UsersPage;
