import {SearchParams} from "next/dist/server/request/search-params";
import {IUser} from "@/models/user-models/UserModel";


export const getUserFromSearchParams = async (
    searchParams: Promise<SearchParams>): Promise<IUser | null> => {
        try {
            const {data} = await searchParams;

            if (typeof data === 'string') {
                const user = JSON.parse(data) as IUser;
                console.log(user);
                return user;
            }
            return null;
        } catch (error) {
            console.log('Error parsing user data:', error);
            return null;
        }
};
