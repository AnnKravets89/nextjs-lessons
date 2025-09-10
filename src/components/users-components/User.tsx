import React, {FC} from 'react';
import {IUser} from "@/models/user-models/UserModel";
import Link from "next/link";

type UserProps = {
    user: IUser;
}

const User: FC<UserProps> = ({user}) => {
    return (
        <div>
            <ul>
                <li key={user.id}>
                    <Link href={{pathname:`/users/${user.id}`, query:{data: JSON.stringify(user)}}}>{user.id} {user.name}</Link>
                </li>
            </ul>
        </div>
    );
};

export default User;
