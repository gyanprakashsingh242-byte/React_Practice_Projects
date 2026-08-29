// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


// import React, {useState} from "react";
// import './App.css';
// export default function App(){
//   const[showMessage,setShowMessage]=useState(false);
//   return(
//     <div style={{fontFamily:"sans-serif",padding:20}}>
//       <h1>Logical AND (&&) Example</h1>
//        {/Button se login/logout toggle krege/}
//        <button onClick={()=>setShowMessage(!showMessage)}>
        
//         {showMessage?"Hide":"Show"}Message
//        </button>
//         { showMessage && <p>Hello this message is only visible when showMessage=true.</p>}
//     </div>
//   )
// }
// import React, {useState} from "react";
// export default function App(){
//     const [isLoggedIn, setIsLoggedIn] = useState(false);
//     return(
//         <div style = {{fontFamily:"sans-serif", padding:20}}>
//             <h1>Conditional Rendering Example </h1>
//             <button onClick = {()=> setIsLoggedIn(!isLoggedIn)}>
//                 {isLoggedIn ? "Logout" : "Login"}
//             </button>
//             {isLoggedIn ?(
//                 <p>WELCOME Back, you are logged in--</p>
//             ):(
//                <p>PLEASE log in to continue</p> 
//             )}
//         </div>
//     )
// }
// React jo hota and library ka ek main object hota hai.Jiska use hum js xml ko chlne ke krte hai.
// Usestate->ye react ka ek hook hota hai jo component ke andar state banata hai/
// state ye ek esa data hota jo change hoskta hai.
// Form "React"->ye batata hai ki import react library se aay hai.
// Export default jo hota hai ye humre file ke main component ko bhejta hai dusri file mebina kisi and other import 
// Isloggedin->ye humre current value ko dikhhta or vo value true ya false hoti.
// setisloggedin->ye ek funtion hai jiska use hum hmhre current value ko change krne ke liye krte hai.
// Usestate 
// return

// React router- ek library hoti hai handle karti hai navigation part react ke andar, ye allow 
// karta hai single page application bnane mein jha page reload nahi hota bas content dynamically 
// change hoti hai.

// 1.  Browser router- Ye wrapper component hai jo pure application ko react router ki power provide karta hai.1- Ye ek base environment hai routing ke liye.
// - Ye application ke andar routing possible bnata hai.
// - Ye browser ke history api jse back, forward ko handle karta hai.

// 2.  Routes-  Ek container hai jisme hum apne multiple routes component define karte hai, every route ek path/url ke sath
// link hota hai or uss path ke according se ek component render hota hai.
// - Iska use hum different pages bnane ke liye karte hai.

// 3.  Link- ek component hai jo html ke tag <a> jsa hota hai lekin bina page reload ke navigate karta hai.

// 4. Use Parameter(useParams)-  ek react hook hai jo

import React from "react";
import {BrowserRouter, Routes,Route,Link,useParams}from "react-router-dom";
// home component
function Home(){
    return <h2>Welcome to Haridwar University</h2>
}
// Add next page About Component----->
function About(){
    return <h2>Haridwar University is too good for students</h2>
}
// users component (Dynamic)
function User(){
    const {id}=useParams();
    return <h2>User profile mean student ka attendence hu me matter nhi krta</h2>
}
function app(){
    return(
        <BrowserRouter>
    
    <div>
        {/*Navigating parts*/}
        <Routes>
            <Route path ="/element"element ={<Home/>}/>
            <Route path ="/about"element ={<About/>}/>
            <Route path ="/user/:id" element ={<User/>}/>
            </Routes>
            </div>
            </BrowserRouter>
    );

}
export default app;

