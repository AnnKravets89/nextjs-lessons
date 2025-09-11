import Form from "next/form";
import {getMeals, saveMeal} from "@/server-actions/serverActions";

export default async function Home() {
    const mealsArray = await getMeals();

    return (
        <div className="font-sans items-center justify-items-center sm-p-20  gap-16">
            <main className="flex flex-col gap-10 p-5">

                <Form action={saveMeal} className={'flex flex-col gap-5'}>
                    <input type="text" name={'title'}  className={'bg-gray-700'}/>
                    <button className={'bg-blue-700'}>Send</button>
                </Form>

                <ul className={'flex flex-col '}>
                    {
                       mealsArray.map((meal) => (
                           <li key={meal.id}>
                               {meal.title}
                           </li>
                       ))
                    }
                </ul>



            </main>
        </div>
    );
}
