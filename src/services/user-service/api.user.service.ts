import {IUser} from "@/models/user-models/UserModel";
import {urls} from "@/constants/urls";

export const userService = {
    getUsers: async (): Promise<IUser[]> => {
        return await fetch(urls.users.allUsers)
            .then(value => value.json())
    }
}
