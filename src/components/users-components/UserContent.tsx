import React, {FC} from 'react';
import {IUser} from "@/models/user-models/UserModel";

type UserContentProps = {
    user: IUser | null;
}

const UserContent: FC<UserContentProps> = ({user}) => {
    return (
        <div>
            {
                user && <>
                    <h2><span>{user.id}. </span>{user.name}</h2>
                <ul>
                    <li>username: {user.username}</li>
                    <li>email: {user.email}</li>
                    <li>Phone: {user.phone}</li>
                    <li>Website: {user.website}</li>
                        <ul>
                            <li>Address</li>
                            <li>City: {user.address.city}</li>
                            <li>Street: {user.address.street}</li>
                            <li>Suite: {user.address.suite}</li>
                            <li>Zipcode: {user.address.zipcode}</li>
                                <ol>
                                    <li>{user.address.geo.lng}</li>
                                    <li>{user.address.geo.lat}</li>
                                </ol>
                        </ul>
                    <li>Company</li>
                    <li>Name: {user.company.name}</li>
                    <li>Catch Phrase: {user.company.catchPhrase}</li>
                    <li>Activity: {user.company.bs}</li>
                </ul>
                </>
            }
        </div>
    );
};

export default UserContent;
