import Form from "next/form";

export default function Home() {
  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="">

          {/*<form action="/submit" className={'flex flex-col gap-5'}>*/}
          {/*    <input type="text" name={'name'} placeholder={'login'} className={'bg-gray-700'}/>*/}
          {/*    <input type="text" name={'password'} placeholder={'password'} className={'bg-gray-700'}/>*/}
          {/*    <button className={'bg-blue-700'}>Submit</button>*/}
          {/*</form>*/}

          <Form action={'/submit'} className={'flex flex-col gap-5'}>
              <input type="text" name={'name'} placeholder={'login'} className={'bg-gray-700'}/>
              <input type="text" name={'password'} placeholder={'password'} className={'bg-gray-700'}/>
              <button className={'bg-blue-700'}>Submit</button>
          </Form>




      </main>
    </div>
  );
}
