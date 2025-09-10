import type { Metadata } from 'next';
import React, {FC} from 'react';
import UserContent from "@/components/users-components/UserContent";
import {SearchParams} from "next/dist/server/request/search-params";
import {getUserFromSearchParams} from "@/helpers/user.helper";

type Props = {
    params: Promise<{id: string}>;
    searchParams: Promise<SearchParams>;
}
export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;

    return {
        title: 'User page title ' + id,
    }
}

const UserPage: FC<Props> = async ({searchParams}) => {
    const user = await getUserFromSearchParams(searchParams);
    return (
        <div>
            <UserContent user={user} />
        </div>
    );
};

export default UserPage;
