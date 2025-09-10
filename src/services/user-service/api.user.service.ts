import {IUser} from "@/models/user-models/UserModel";

export const userService = {
    getUsers: async (): Promise<IUser[]> => {
        return await fetch('https://jsonplaceholder.typicode.com/users')
            .then(value => value.json());
    }
}
