// // 





// import "./App.css";
// import Navbar from "./component/Navbar";
// import { Outlet } from 'react-router-dom';
// import { useState } from "react";
// import Loginform from "./features/Loginform"; 
// import Signupform from "./features/Signupform"; // 👈 create this new component

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showSignup, setShowSignup] = useState(false); // 👈 to toggle login/signup

//   return (
//     <div className="app-container">
//       <h3>Welcome to the E-commerce Project MyStore</h3>

//       {!isLoggedIn ? (
//         showSignup ? (
//           <Signupform
//             onSignupSuccess={() => {
//               setShowSignup(false); // go back to login after signup
//             }}
//             onSwitchToLogin={() => setShowSignup(false)}
//           />
//         ) : (
//           <Loginform
//             onLoginSuccess={() => setIsLoggedIn(true)}
//             onSwitchToSignup={() => setShowSignup(true)}
//           />
//         )
//       ) : (
//         <>
//           <Navbar />
//           <Outlet />
//         </>
//       )}
//     </div>
//   );
// }

// export default App;



import "./App.css";
import Navbar from "./component/Navbar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import Loginform from "./features/Loginform";
import Signupform from "./features/Signupform";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <div className="app-container">
      <h3>Welcome to the E-commerce Project MyStore</h3>

      {!isLoggedIn ? (
        showSignup ? (
          <Signupform
            onSignupSuccess={() => {
              setShowSignup(false);
            }}
            onSwitchToLogin={() => setShowSignup(false)}
          />
        ) : (
          <Loginform
            onLoginSuccess={() => setIsLoggedIn(true)}
            onSwitchToSignup={() => setShowSignup(true)}
          />
        )
      ) : (
        <>
          <Navbar />
          <Outlet />
        </>
      )}
    </div>
  );
}

export default App;
