import Index from"./Components/index";
import About from"./Components/about";
import Contact from"./Components/contact";
import { BrowserRouter,Route,Routes,Link } from 'react-router-dom';

const App=()=> {
  return (
   
    <BrowserRouter>

    <Routes>
<Route path="" element={<Index/>}></Route>
<Route path="/contact" element={<Contact/>}></Route>
<Route path="/about" element={<About/>}></Route>
 </Routes>
    </BrowserRouter>
  );
}

export default App;
