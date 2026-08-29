import React from 'react';
import Card from './components/card';
const App = () => {
  return(
    <div className='parent'>
      
      <Card user='Aman' age={18} img="https://images.unsplash.com/photo-1761892464046-dd9ee385ae90?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=1000"/>
      <Card user='Gyan' age={23} img = "https://plus.unsplash.com/premium_photo-1761827497707-e29b16317241?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDEwfENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=1000"/>
      
    </div>
  )
}
export default App;
