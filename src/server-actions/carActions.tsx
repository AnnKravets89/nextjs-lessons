"use server";

import {carService} from "@/services/api.car.service";
import {redirect} from "next/navigation";
import {carValidator} from "@/validator/car.validator";

export const createCar = async (formData: FormData): Promise<void> => {
    const carData = {
         brand: formData.get('brand') as string,
         price: Number(formData.get('price')),
         year: Number(formData.get('year')),
    };

    const {error} = carValidator.validate(carData);
    if (error) {
        console.error("Server-side validator failed: ", error.details);
    }

     await carService.createCar(carData);

    redirect('/cars');
}
