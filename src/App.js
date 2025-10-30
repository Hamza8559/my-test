
import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import '../src/App.css'
import Banner from '../src/Components/Banner/index'
import About from '../src/Components/About/index'
import Services from '../src/Components/Services/index'
import Choice from '../src/Components/Choice/index'
import Clients from '../src/Components/Clients/index'

function App() {
  return (
    <>
      <Banner />
      <About />
      <Services />
      <Choice />
      <Clients />
    </>
  );
}

export default App;
