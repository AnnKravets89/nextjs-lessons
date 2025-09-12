import React from 'react';
import Form from "next/form";
import {createCar} from "@/server-actions/carActions";

const CarForm = () => {
    return (
        <div className={'flex justify-center items-center w-full'}>
            <div className={'flex flex-col items-center gap-4 p-10 '}>
                <h2 className={'text-2xl'}>Create New Car</h2>
                <Form action={createCar} className={'w-full flex flex-col items-center gap-5 p-5'}>
                    <input type="text" name={'brand'} placeholder={'brand'} className={'bg-gray-500'}/>
                    <input type="number" name={'price'} placeholder={'price'} className={'bg-gray-500'} />
                    <input type="number" name={'year'} placeholder={'year'} className={'bg-gray-500'}/>
                    <button className={'bg-sky-500/50 p-2.5 rounded-sm'}>Add Car</button>
                </Form>
            </div>
        </div>
    );
};

export default CarForm;
