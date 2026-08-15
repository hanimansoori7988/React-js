import React from "react";
import { useNavigate } from "react-router-dom";
const Number = () => {
  const navigate = useNavigate();
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const updateNums = numbers.map((number, index) => (
    <li key={index}>{number}</li>
  ));

  return (
    <>
      <ul>
        <li>
          {updateNums}
        </li>
      </ul>
      <button onClick={() => navigate("/home")}>go to homen</button>
    </>
  );
};

export default Number;
