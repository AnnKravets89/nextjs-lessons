"use client";
import React from 'react';
import Form from "next/form";
import {createCar} from "@/server-actions/carActions";
import {useForm} from "react-hook-form";
import {ICar} from "@/models/CarModel";
import {joiResolver} from "@hookform/resolvers/joi";
import {carValidator} from "@/validator/car.validator";

const CarForm = () => {
    const {
        register,
        formState: {errors, isValid},
    } = useForm<ICar>({mode: 'all', resolver: joiResolver(carValidator)});

    return (
        <div className={'flex justify-center items-center w-full'}>
            <div className={'flex flex-col items-center gap-4 p-10 '}>
                <h2 className={'text-2xl'}>Create New Car</h2>

                <Form action={createCar}
                      className={'w-full flex flex-col items-center gap-5 p-5'}>
                    <label>
                        <input type="text" {...register('brand')} placeholder={'brand'} className={'w-2xs bg-gray-500 p-[3px]'}/>
                        {errors.brand && <div>{errors.brand.message}</div>}
                    </label>

                    <label>
                        <input type="number" {...register('price')} placeholder={'price'} className={'w-2xs bg-gray-500 p-[3px]'}/>
                        {errors.price && <div>{errors.price.message}</div>}
                    </label>

                    <label>
                        <input type="number" {...register('year')} placeholder={'year'} className={'w-2xs bg-gray-500 p-[3px]'}/>
                        {errors.year && <div>{errors.year.message}</div>}
                    </label>

                    <button disabled={!isValid}
                         className={'bg-sky-500/50 p-2.5 rounded-sm'}>Add Car</button>
                </Form>

            </div>
        </div>
    );
};

export default CarForm;
