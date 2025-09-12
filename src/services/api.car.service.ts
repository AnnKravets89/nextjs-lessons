import {ICar} from "@/models/CarModel";

const API_URL = 'http://185.69.152.209/carsAPI/v1/cars';

export const carService = {
    async createCar(carData: ICar): Promise<ICar>  {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(carData),
        });

        if (!response.ok) {
            throw new Error('Failed to create car.');
        }
        return response.json();
    },

    getCars: async (): Promise<ICar[]> => {
        const response =  await fetch(API_URL, {cache: 'no-store'});
            if (!response.ok) {
                throw new Error('Failed to create car.');
            }
            return response.json();
    }
};

