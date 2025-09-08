import type { Metadata } from 'next';
import React, {FC} from 'react';

type Props = {
    params: {id: string}
}

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
    const {id} = await params;

    return {
        title: 'User page title' + id,
    }
}
const UserPage: FC<Props> = async ({params}) => {

    const {id} = await params;

    return (
        <div>
            user page {id}
        </div>
    );
};

export default UserPage;
