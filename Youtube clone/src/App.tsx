import Navbar from './compenents/navbar';
import Sidebar from './compenents/sidebar';
import MainView from './compenents/mainview';
import { useState } from 'react';

import './App.css'



function App() {

  const [expanded, setExpanded] = useState(false);
  

  return (
    <div className="bg-[#0f0f0f] justify-stretch h-screen w-screen overflow-hidden">
      <Navbar expanded={expanded} setExpanded={setExpanded} />
 
      <Sidebar expanded={expanded} />
      <MainView expanded={expanded} />
   
      
      
    </div>
  );
};

export default App;
