import React , {useState} from 'react';
import AboutPage from './AboutPage';
import HomePage from './HomePage';

function App() {
  return(
    <div style={{display:'flex',justifyContent:'space-around'} }>
      
      <AboutPage/>
      <HomePage/>
    </div>
  )
}

export default App;