import React from "react";
import { useNavigate } from "react-router";

const BackBtn = () => {
  const navigate = useNavigate();
  return (
    <div className='bg-red-400 p-2 rounded-md cursor-pointer hover:bg-red-500' onClick={() => navigate(-1)}>
      BackBtn
    </div>
  );
};

export default BackBtn;
