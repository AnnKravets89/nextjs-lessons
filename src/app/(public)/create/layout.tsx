import React from "react";
import {Metadata} from "next";

export const metadata: Metadata = {
    title: 'CreateLayout metadata'
}
type Props = {children: React.ReactNode};
const CreateLayout = ({ children }: Props) => {
    return (
        <div>
            <hr/>

            {children}
            <hr/>
        </div>
    );
};

export default CreateLayout;
