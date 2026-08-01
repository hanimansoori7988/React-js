import React, { useContext } from 'react';
import {Data,Data1} from './App';

function CardC() {
  const myname=useContext(Data);
  const name=useContext(Data1);
  return (
  //  <Data.Consumer>{(username)=> <h1>My Name is {username}</h1>}</Data.Consumer>
<h1>my name is {myname}and{name}</h1>
  )
}

export default CardC;
