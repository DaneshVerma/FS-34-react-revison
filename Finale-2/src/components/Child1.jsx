import { Suspense } from "react";
import { useLoaderData } from "react-router";

const Child1 = () => {
  const data = useLoaderData();
  console.log(data);

  return (

      <div>
        {data.map((item) => {
          return (
            <div key={item.id} className='border-2 border-black m-2 p-2'>
              <h1 className='text-2xl font-bold'>{item.title}</h1>
              <p>{item.body}</p>
            </div>
          );
        })}
      </div>
  );
};

export default Child1;
