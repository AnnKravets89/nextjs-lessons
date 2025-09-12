"use server";

import {carService} from "@/services/api.car.service";
import {redirect} from "next/navigation";

export const createCar = async (formData: FormData): Promise<void> => {
    const brand = formData.get('brand') as string;
    const price = Number(formData.get('price'));
    const year = Number(formData.get('year'));

     await carService.createCar({brand, price, year});

    redirect('/cars');
}
