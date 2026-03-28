import React from "react";
import { useParams } from "react-router";
import BackBtn from "./BackBtn.jsx";

const Details = () => {
  const { name } = useParams();
  console.log(name);

  return (
    <>
      <div className='flex justify-center items-center bg-yellow-300 text-5xl h-screen'>
        Mera name - {name}
        <BackBtn />
      </div>
    </>
  );
};

export default Details;
