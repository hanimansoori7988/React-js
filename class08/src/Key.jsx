import React from "react";

const Key = () => {
 
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  const updateNums = numbers.map((number, index) => (
    <li key={index}>{number}</li>
  ));

  return (
    <>
      <ul>
        
          {updateNums}
        
      </ul>
     
    </>
  );
};

export default Key;
