// import React, { useEffect, useRef } from 'react';
// import { useFormik } from 'formik';

// function Loginform() {
//   const refEmail = useRef();
//   const refPassword = useRef();
//   const refLoginButton = useRef();
//   const refOutput = useRef();

//   useEffect(() => {
//     refEmail.current.focus(); // Focus on email when component mounts
//   }, []);

//   const handleEmailKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       refPassword.current.focus(); // Focus password on Enter
//     }
//   };

//   const handlePasswordKeyPress = (e) => {
//     if (e.key === 'Enter') {
//       e.preventDefault();
//       refLoginButton.current.focus(); // Focus login button on Enter
//     }
//   };

//   const handleLoginClick = () => {
//     const emailValue = refEmail.current.value;
//     refOutput.current.innerText = `Email Entered: ${emailValue}`;
//   };

//   const loginform = useFormik({
//     initialValues: {
//       emailid: '',
//       password: '',
//     },
//     onSubmit: (values) => {
//        if (values.emailid && values.password) {
//         onLoginSuccess(); // 🔐 Call parent to switch to app
//       } else {
//         alert("Fill both fields");
//       }
//     },
//   });

//   return (
//     <div>
//       <h2>Login Form</h2>
//       <form onSubmit={loginform.handleSubmit}>
//         <p><label>Email ID:</label></p>
//         <input
//           type="text"
//           name="emailid"
//           ref={refEmail}
//           onChange={loginform.handleChange}
//           onKeyDown={handleEmailKeyPress}
//         />
//         <br />

//         <p><label>Password:</label></p>
//         <input
//           type="password"
//           name="password"
//           ref={refPassword}
//           onChange={loginform.handleChange}
//           onKeyDown={handlePasswordKeyPress}
//         />
//         <br /><br />

//         <button type="submit" ref={refLoginButton} onClick={handleLoginClick}>
//           Login
//         </button>
//         <h3 ref={refOutput}></h3>
//       </form>
//     </div>
//   );
// }

// export default Loginform;
import React, { useEffect, useRef } from 'react';
import { useFormik } from 'formik';
import '../App.css';
import './Login.css';

function Loginform({ onLoginSuccess, onSwitchToSignup }) {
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
        navigate('/home'); 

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
              <span
                style={{ color: '#e60073', cursor: 'pointer' }}
                onClick={onSwitchToSignup}
              >
                Sign Up
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Loginform;





// import React, { useEffect, useRef } from 'react';
// import { useFormik } from 'formik';
// import { useNavigate } from 'react-router-dom'; // <-- import useNavigate
// import '../App.css';
// import './Login.css';

// function Loginform({ onSwitchToSignup }) {
//   const refUsername = useRef();
//   const refPassword = useRef();
//   const refLoginButton = useRef();
//   const refOutput = useRef();

//   const navigate = useNavigate(); // <-- initialize navigate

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
//         navigate('/home'); // <-- redirect to Home page
//       } else {
//         alert('Please fill all fields');
//       }
//     },
//   });

//   return (
//     <div className="login">
//       <div className="loginpage">
//         <h2>Login Form</h2>
//         <form onSubmit={loginform.handleSubmit}>
//           <label>Username:</label>
//           <input
//             type="text"
//             name="username"
//             ref={refUsername}
//             onChange={loginform.handleChange}
//             onKeyDown={(e) => handleKeyPress(e, refPassword)}
//           />
//           {loginform.errors.username && (
//             <p style={{ color: 'red', margin: 0 }}>{loginform.errors.username}</p>
//           )}

//           <label>Password:</label>
//           <input
//             type="password"
//             name="password"
//             ref={refPassword}
//             onChange={loginform.handleChange}
//             onKeyDown={(e) => handleKeyPress(e, refLoginButton)}
//           />
//           {loginform.errors.password && (
//             <p style={{ color: 'red', margin: 0 }}>{loginform.errors.password}</p>
//           )}

//           <p className="remember-me-container">
//             <input type="checkbox" id="remember" /> <b>Remember Me</b>
//           </p>

//           <button type="submit" ref={refLoginButton}>
//             Login
//           </button>
//           <h3 ref={refOutput}></h3>

//           <p style={{ textAlign: 'center', marginTop: '10px' }}>
//             Don't have an account?{' '}
//             <span
//               style={{ color: '#e60073', cursor: 'pointer' }}
//               onClick={onSwitchToSignup}
//             >
//               Sign Up
//             </span>
//           </p>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Loginform;
