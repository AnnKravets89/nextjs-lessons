import './Cars.css'
import React from 'react';
import Car from "@/components/cars-components/Car";
import {carService} from "@/services/api.car.service";

const Cars = async () => {
    const cars = await carService.getCars();
    console.log(cars);

    return (
        <div className={'cars-container'}>
            <h1 className={'text-center text-3xl'}>Cars</h1>
            <div className={'cars'}>
                {
                    cars.map((car) => (<Car key={car.id} car={car} />))
                }
            </div>
        </div>
    );
};

export default Cars;
