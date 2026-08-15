import React from 'react'
import {useNavigate} from 'react-router-dom';
const About = () => {
    const navigate=useNavigate();
  return (
 <>
 <h1>Components of React</h1>
  <button onClick={() => navigate("/number")}>
                Go to Number
            </button>
 </>
  )
}

export default About
