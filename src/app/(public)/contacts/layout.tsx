import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
    title: 'ContactLayout metadata'
}
type Props = {children: React.ReactNode};
const ContactLayout = ({ children }: Props) => {
    return (
        <div>
            <hr/>
        contact layout
    {children}
    <hr/>
    </div>
);
};

export default ContactLayout;
