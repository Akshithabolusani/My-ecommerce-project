



// import React, { useEffect, useRef } from 'react';
// import { useFormik } from 'formik';
// import '../App.css';
// import './Login.css';

// function Loginform({ onLoginSuccess, onSwitchToSignup }) {
//   const refUsername = useRef();
//   const refPassword = useRef();
//   const refLoginButton = useRef();
//   const refOutput = useRef();

//   useEffect(() => {
//     refUsername.current.focus();
//   }, []);

//   const handleKeyPress = (e, nextRef) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       nextRef.current.focus();
//     }
//   };

//   const loginform = useFormik({
//     initialValues: {
//       username: '',
//       password: '',
//     },
//     validate: (values) => {
//       const errors = {};
//       if (!values.username.trim()) {
//         errors.username = 'Username is required';
//       }
//       if (!values.password.trim()) {
//         errors.password = 'Password is required';
//       }
//       return errors;
//     },
//     onSubmit: (values) => {
//       if (values.username.trim() && values.password.trim()) {
//         refOutput.current.innerText = `Welcome, ${values.username}`;
//         onLoginSuccess();

//         // Removed navigate('/home'); to avoid error
//       } else {
//         alert('Please fill all fields');
//       }
//     },
//   });

//   return (
//     <div>
//       <div className="login">
//         <div className="loginpage">
//           <h2>Login Form</h2>
//           <form onSubmit={loginform.handleSubmit}>
//             <label>Username:</label>
//             <input
//               type="text"
//               name="username"
//               ref={refUsername}
//               onChange={loginform.handleChange}
//               onKeyDown={(e) => handleKeyPress(e, refPassword)}
//               value={loginform.values.username}
//             />
//             {loginform.errors.username && (
//               <p style={{ color: 'red', margin: 0 }}>{loginform.errors.username}</p>
//             )}

//             <label>Password:</label>
//             <input
//               type="password"
//               name="password"
//               ref={refPassword}
//               onChange={loginform.handleChange}
//               onKeyDown={(e) => handleKeyPress(e, refLoginButton)}
//               value={loginform.values.password}
//             />
//             {loginform.errors.password && (
//               <p style={{ color: 'red', margin: 0 }}>{loginform.errors.password}</p>
//             )}

//             <p className="remember-me-container">
//               <input type="checkbox" id="remember" /> <b>Remember Me</b>
//             </p>

//             <button type="submit" ref={refLoginButton}>
//               Login
//             </button>
//             <h3 ref={refOutput}></h3>

//             <p style={{ textAlign: 'center', marginTop: '10px' }}>
//               Don't have an account?{' '}
//               <span
//                 style={{ color: '#e60073', cursor: 'pointer' }}
//                 onClick={onSwitchToSignup}
//               >
//                 Sign Up
//               </span>
//             </p>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Loginform;


import React, { useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import { Link } from 'react-router-dom';  // import Link
import '../App.css';


function Loginform({ onLoginSuccess }) {
  const refUsername = useRef();
  const refPassword = useRef();
  const refLoginButton = useRef();
  const refOutput = useRef();

  useEffect(() => {
    refUsername.current.focus();
  }, []);

  const handleKeyPress = (e, nextRef) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      nextRef.current.focus();
    }
  };

  const loginform = useFormik({
    initialValues: {
      username: '',
      password: '',
    },
    validate: (values) => {
      const errors = {};
      if (!values.username.trim()) {
        errors.username = 'Username is required';
      }
      if (!values.password.trim()) {
        errors.password = 'Password is required';
      }
      return errors;
    },
    onSubmit: (values) => {
      if (values.username.trim() && values.password.trim()) {
        refOutput.current.innerText = `Welcome, ${values.username}`;
        onLoginSuccess();
      } else {
        alert('Please fill all fields');
      }
    },
  });

  return (
    <div>
      <div className="login">
        <div className="loginpage">
          <h2>Login Form</h2>
          <form onSubmit={loginform.handleSubmit}>
            <label>Username:</label>
            <input
              type="text"
              name="username"
              ref={refUsername}
              onChange={loginform.handleChange}
              onKeyDown={(e) => handleKeyPress(e, refPassword)}
              value={loginform.values.username}
            />
            {loginform.errors.username && (
              <p style={{ color: 'red', margin: 0 }}>{loginform.errors.username}</p>
            )}

            <label>Password:</label>
            <input
              type="password"
              name="password"
              ref={refPassword}
              onChange={loginform.handleChange}
              onKeyDown={(e) => handleKeyPress(e, refLoginButton)}
              value={loginform.values.password}
            />
            {loginform.errors.password && (
              <p style={{ color: 'red', margin: 0 }}>{loginform.errors.password}</p>
            )}

            <p className="remember-me-container">
              <input type="checkbox" id="remember" /> <b>Remember Me</b>
            </p>

            <button type="submit" ref={refLoginButton}>
              Login
            </button>
            <h3 ref={refOutput}></h3>

            <p style={{ textAlign: 'center', marginTop: '10px' }}>
              Don't have an account?{' '}
              <Link to="/signup" style={{ color: '#e60073', cursor: 'pointer' }}>
                Sign Up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Loginform;
