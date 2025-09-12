import React, {FC} from 'react';
import {ICar} from "@/models/CarModel";

type CarProps = {
    car: ICar;
}

const Car: FC<CarProps> = ({car}) => {
    return (
        <div>
            <ul>
                <li>Brand: {car.brand}</li>
                <li>Year: {car.year}</li>
            </ul>
        </div>
    );
};

export default Car;
