import React, { useRef, useEffect } from "react";
import { useFormik } from "formik";
import "../App.css";
import "./Login.css";

function SignupForm({ onSignupSuccess, onSwitchToLogin }) {
  const refFirstname = useRef();
  const refLastname = useRef();
  const refEmail = useRef();
  const refPassword = useRef();
  const refConfirmPassword = useRef();
  const refSignupButton = useRef();

  useEffect(() => {
    refFirstname.current.focus();
  }, []);

  const handleKeyPress = (e, nextRef) => {
    if (e.key === "Enter") {
      e.preventDefault();
      nextRef.current.focus();
    }
  };

  const signupForm = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      emailid: "",
      password: "",
      confirmPassword: "",
    },
    validate: (values) => {
      const errors = {};
      if (!values.firstname.trim()) errors.firstname = "First name is required";
      if (!values.lastname.trim()) errors.lastname = "Last name is required";

      if (!values.emailid.trim()) {
        errors.emailid = "Email is required";
      } else if (
        !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.emailid)
      ) {
        errors.emailid = "Invalid email format";
      }

      if (!values.password.trim()) errors.password = "Password is required";

      if (values.password !== values.confirmPassword) {
        errors.confirmPassword = "Passwords do not match";
      }
      return errors;
    },
    onSubmit: (values) => {
      alert(`Account created for: ${values.firstname} ${values.lastname}`);
      onSignupSuccess(); // Go to main app or back to login
    },
  });

  return (
    <div className="login">
      <div className="loginpage">
        <h2>Sign Up</h2>
        <form onSubmit={signupForm.handleSubmit}>
          <label>Firstname:</label>
          <input
            type="text"
            name="firstname"
            ref={refFirstname}
            onChange={signupForm.handleChange}
            onKeyDown={(e) => handleKeyPress(e, refLastname)}
          />
          {signupForm.errors.firstname && (
            <p style={{ color: "red", margin: 0 }}>
              {signupForm.errors.firstname}
            </p>
          )}

          <label>Lastname:</label>
          <input
            type="text"
            name="lastname"
            ref={refLastname}
            onChange={signupForm.handleChange}
            onKeyDown={(e) => handleKeyPress(e, refEmail)}
          />
          {signupForm.errors.lastname && (
            <p style={{ color: "red", margin: 0 }}>
              {signupForm.errors.lastname}
            </p>
          )}

          <label>Email ID:</label>
          <input
            type="text"
            name="emailid"
            ref={refEmail}
            onChange={signupForm.handleChange}
            onKeyDown={(e) => handleKeyPress(e, refPassword)}
          />
          {signupForm.errors.emailid && (
            <p style={{ color: "red", margin: 0 }}>
              {signupForm.errors.emailid}
            </p>
          )}

          <label>Password:</label>
          <input
            type="password"
            name="password"
            ref={refPassword}
            onChange={signupForm.handleChange}
            onKeyDown={(e) => handleKeyPress(e, refConfirmPassword)}
          />
          {signupForm.errors.password && (
            <p style={{ color: "red", margin: 0 }}>
              {signupForm.errors.password}
            </p>
          )}

          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirmPassword"
            ref={refConfirmPassword}
            onChange={signupForm.handleChange}
            onKeyDown={(e) => handleKeyPress(e, refSignupButton)}
          />
          {signupForm.errors.confirmPassword && (
            <p style={{ color: "red", margin: 0 }}>
              {signupForm.errors.confirmPassword}
            </p>
          )}

          <button type="submit" ref={refSignupButton}>
            Create Account
          </button>

          <p style={{ textAlign: "center", marginTop: "10px" }}>
            Already have an account?{" "}
            <span
              style={{ color: "#e60073", cursor: "pointer" }}
              onClick={onSwitchToLogin}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupForm;



