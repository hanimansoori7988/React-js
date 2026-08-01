import React from 'react';
import { createContext } from 'react';
import CardC from './CardC';

const Data = createContext();
const Data1 = createContext();
const username="UmeHani";
const name="Hani";

function App  (){
  return (
    <Data1.Provider value={name}>
   <Data.Provider value ={username}>
    <CardC/>

   </Data.Provider>
   </Data1.Provider>
  )
}

export default App;
export {Data,Data1};
