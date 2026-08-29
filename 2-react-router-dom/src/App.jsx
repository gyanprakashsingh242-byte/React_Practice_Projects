import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import Navbar from './components/Navbar.jsx'
// multiple type of router in react-router-dom
// 1. BrowserRouter - most commonly used in web applications and uses the HTML5 history API to keep the UI in sync with the URL.and provides clean URLs without the hash (#) symbol.and supports server-side rendering (SSR).
// 2. HashRouter--uses the URL hash portion (the part after the # symbol) to keep the UI in sync with the URL.and is useful for applications that are served from static file servers that do not support server-side routing.and provides compatibility with older browsers that do not support the HTML5 history API.
// 3. MemoryRouter--keeps the URL state in memory (JavaScript object) rather than in the browser's address bar.and is primarily used for testing purposes or in non-browser environments like React Native.and does not manipulate the browser's URL, so it is not suitable for web applications that require URL synchronization.
// 4. NativeRouter--used in React Native applications to provide routing capabilities.and is similar to BrowserRouter but is designed specifically for mobile apps.and uses the native navigation components of the platform (iOS or Android) to handle navigation transitions.
// 5. StaticRouter--used for server-side rendering (SSR) scenarios.and does not manipulate the browser's URL or history.and allows you to define a static location and context for rendering components on the server.

const App = () => {
  return (
    
    <div>
      <Navbar />
      <div>
        <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
      </div>

    </div>
  )
}

export default App

