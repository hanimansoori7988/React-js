import { useState } from "react";

const useCounter = (Value) => {
    const [count,setCount] = useState(Value);

    function Increament(){
        setCount(count+1);
    }

     function Decreament(){
        setCount(count-1);
    }

  return 
  [count,Increament,Decreament];
};

export default useCounter;

