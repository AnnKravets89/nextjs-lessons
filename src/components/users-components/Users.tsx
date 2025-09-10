import {userService} from "@/services/user-service/api.user.service";
import User from "@/components/users-components/User";

const Users = async () => {
    const users = await userService.getUsers();
    console.log(users);

    return (
        <div>
            {
                users.map((user) => (<User key={user.id} user={user} />))
            }
        </div>
    );
};

export default Users;
