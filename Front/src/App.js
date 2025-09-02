import React from 'react';
import { MDBBtn, MDBContainer } from 'mdb-react-ui-kit';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Compare from './component/Compare/Compare';
import Login from './component/loginModule/Login';
import Register from './component/loginModule/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Compare />}/>
          <Route path="/login" element={<Login />} />
        
        <Route path="/sign-up" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
