import './App.css';
import Course from './Course'
import DynamicContent from './DynamicContent';
import Footer from './Footer';
import UseState from './Hooks/UseState';
import UseEffect from './Hooks/UseEffect';
import UseContext from './Hooks/UseContext';
import UseRef from './Hooks/UseRef';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import DynamicPath from './DynamicPath';
import ParentProp from './ParentProp';
import ChildProp from './ChildProp';

function App() {
  
  return (
    <>
       {/* <Course /> */}
       {/* <ParentProp/> */}
       <DynamicContent /> 
       {/* <UseState />  */}
       {/* <UseEffect /> */}
       {/* <UseContext /> */}
       {/* <UseRef /> */} 
    
       {/* <BrowserRouter> 
        {/* <Navbar /> */}
       {/* <Routes> */}
        {/* <Route path='/' element={<Course/>} />
        <Route path='/dynamiccontent' element={<DynamicContent/>} />
        <Route path='/footer' element={<Footer/>} /> */}
         {/* <Route path="/users/:id" element={<User />} /> */}
          {/* <Route path='/users/:id' element={<DynamicPath />} />
       </Routes>
       </BrowserRouter>  */}
    </>
  );
}

export default App;