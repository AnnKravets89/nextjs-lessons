import './Menu.css'
import React from 'react';
import Link from "next/link";

const Menu = () => {
    return (
        <div>
            <ul className="menu">
                <li>
                    <Link href={'/'}>Home</Link>
                </li>
                <li>
                    <Link href={'/cars'}>Cars</Link>
                </li>
                <li>
                    <Link href={'/create'}>Add Car</Link>
                </li>
            </ul>
        </div>
    );
};

export default Menu;
