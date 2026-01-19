// import React, { useRef, useState, useEffect } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useNavigate } from 'react-router-dom';
// import { loginUser, registerUser, clearError } from './../Store/slices/authSlice';
// import '../../index.css';
// import classes from './AuthForm.module.css';

// const Login = ({ onClose, onLoginSuccess, onLoginFailure }) => {
//   const emailInputRef = useRef();
//   const passwordInputRef = useRef();
//   const passwordConfirmationRef = useRef();
//   const nameRef = useRef();
//   const formRef = useRef();
//   const [isLogin, setIsLogin] = useState(true);
//   const [nameError, setNameError] = useState('');
//   const [passwordError, setPasswordError] = useState('');
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { isLoading, error, token } = useSelector((state) => state.auth);

//   // Regular expressions for validation
//   const nameRegex = /^[A-Za-z0-9]+$/; // Letters and number, spaces, aznd hyphens only
//   const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/; // At least one lowercase, one uppercase, one number, minimum 8 characters

//   // Handle click outside to close form
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (formRef.current && !formRef.current.contains(event.target)) {
//         onClose();
//       }
//     };
//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, [onClose]);

//   // Redirect to home if already logged in
//   useEffect(() => {
//     if (token ) {
//       // onClose();
//       navigate('/');
//     }
//   }, [token, navigate, onClose]);

//   const switchAuthModeHandler = () => {
//     setIsLogin((prevState) => !prevState);
//     dispatch(clearError());
//     setNameError('');
//     setPasswordError('');
//   };

//   // Validate name input in real-time
//   const validateName = (name) => {
//     if (!name) {
//       setNameError('Name is required');
//       return false;
//     }
//     if (!nameRegex.test(name)) {
//       setNameError('Name can only contain letters, spaces, or hyphens');
//       return false;
//     }
//     setNameError('');
//     return true;
//   };

//   // Validate password input in real-time
//   const validatePassword = (password) => {
//     if (!password) {
//       setPasswordError('Password is required');
//       return false;
//     }
//     if (!passwordRegex.test(password)) {
//       setPasswordError('Password must contain at least one uppercase letter, one lowercase letter, one number, and be at least 8 characters long');
//       return false;
//     }
//     setPasswordError('');
//     return true;
//   };

//   // Handle input changes for real-time validation
//   const handleNameChange = () => {
//     if (!isLogin) {
//       validateName(nameRef.current.value);
//     }
//   };

//   const handlePasswordChange = () => {
//     validatePassword(passwordInputRef.current.value);
//   };

//   const submitHandler = async (event) => {
//     event.preventDefault();

//     const enteredEmail = emailInputRef.current.value;
//     const enteredPassword = passwordInputRef.current.value;

//     if (isLogin) {
//       // Validate password for login
//       if (!validatePassword(enteredPassword)) {
//         onLoginFailure('password');
//         return;
//       }

//       try {
//         await dispatch(loginUser({ email: enteredEmail, password: enteredPassword })).unwrap();
//         onLoginSuccess('login');
//       } catch (err) {
//         const errorMessage = err?.message || error || 'Login failed';
//         if (errorMessage.toLowerCase().includes('email')) {
//           onLoginFailure('email');
//         } else if (errorMessage.toLowerCase().includes('password')) {
//           onLoginFailure('password');
//         } else {
//           onLoginFailure('generic');
//         }
//       }
//     } else {
//       const enteredPasswordConfirmation = passwordConfirmationRef.current.value;
//       const enteredName = nameRef.current.value;

//       // Validate name and password for signup
//       const isNameValid = validateName(enteredName);
//       const isPasswordValid = validatePassword(enteredPassword);

//       if (!isNameValid || !isPasswordValid) {
//         onLoginFailure('validation');
//         return;
//       }

//       // Check if passwords match
//       if (enteredPassword !== enteredPasswordConfirmation) {
//         setPasswordError('Passwords do not match');
//         onLoginFailure('password');
//         return;
//       }

//       try {
//         await dispatch(
//           registerUser({
//             name: enteredName,
//             email: enteredEmail,
//             password: enteredPassword,
//             password_confirmation: enteredPasswordConfirmation,
//           })
//         ).unwrap();
//         onLoginSuccess('signup');
//       } catch (err) {
//         const errorMessage = err?.message || error || 'Registration failed';
//         if (errorMessage.toLowerCase().includes('email')) {
//           onLoginFailure('email');
//         } else if (errorMessage.toLowerCase().includes('password')) {
//           onLoginFailure('password');
//         } else {
//           onLoginFailure('generic');
//         }
//       }
//     }
//   };

//   if (token) return null;

//   return (
//     <div className={classes['auth-wrapper']} ref={formRef}>
//       <section className={classes.auth}>
//         <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>
//         <form onSubmit={submitHandler}>
//           <div className={classes.control}>
//             <label htmlFor='email'>Your Email</label>
//             <input type='email' id='email' required ref={emailInputRef} />
//           </div>
//           <div className={classes.control}>
//             <label htmlFor='password'>Your Password</label>
//             <input
//               type='password'
//               id='password'
//               required
//               ref={passwordInputRef}
//               onChange={handlePasswordChange}
//             />
//             {passwordError && <p className={classes.error}>{passwordError}</p>}
//           </div>
//           {!isLogin && (
//             <div className={classes.control}>
//               <label htmlFor='password_confirmation'>Confirmation Password</label>
//               <input
//                 type='password'
//                 id='password_confirmation'
//                 required
//                 ref={passwordConfirmationRef}
//               />
//             </div>
//           )}
//           {!isLogin && (
//             <div className={classes.control}>
//               <label htmlFor='name'>Full Name</label>
//               <input
//                 type='text'
//                 id='name'
//                 required
//                 ref={nameRef}
//                 onChange={handleNameChange}
//               />
//               {nameError && <p className={classes.error}>{nameError}</p>}
//             </div>
//           )}
//           <div className={classes.actions}>
//             {!isLoading && (
//               <button>{isLogin ? 'Login' : 'Create Account'}</button>
//             )}
//             {isLoading && <p>Sending Request...</p>}
//             <button
//               type='button'
//               className={classes.toggle}
//               onClick={switchAuthModeHandler}
//             >
//               {isLogin ? 'Create new account' : 'Login with existing account'}
//             </button>
//           </div>
//         </form>
//       </section>
//     </div>
//   );
// };

// export default Login;
import React, { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearError } from './../Store/slices/authSlice';
import '../../index.css';
import classes from './AuthForm.module.css';

const Login = ({ onClose, onLoginSuccess, onLoginFailure = () => console.log('Login failure callback not provided') }) => {
  const emailInputRef = useRef();
  const passwordInputRef = useRef();
  const passwordConfirmationRef = useRef();
  const nameRef = useRef();
  const formRef = useRef();
  const [isLogin, setIsLogin] = useState(true);
  const [nameError, setNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, token } = useSelector((state) => state.auth);

  // Regular expressions for validation
  const nameRegex = /^[A-Za-z0-9\s-]+$/; // Letters, numbers, spaces, and hyphens
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;

  // Handle click outside to close form
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        onClose();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [onClose]);

  // Redirect to home if already logged in
  useEffect(() => {
    if (token) {
      // onClose();
      navigate('/');
    }
  }, [token, navigate, onClose]);

  const switchAuthModeHandler = () => {
    setIsLogin((prevState) => !prevState);
    dispatch(clearError());
    setNameError('');
    setPasswordError('');
  };

  // Validate name input in real-time
  const validateName = (name) => {
    if (!name) {
      setNameError('Name is required');
      return false;
    }
    if (!nameRegex.test(name)) {
      setNameError('Name can only contain letters, spaces, or hyphens');
      return false;
    }
    setNameError('');
    return true;
  };

  // Validate password input in real-time
  const validatePassword = (password) => {
    if (!password) {
      setPasswordError('Password is required');
      return false;
    }
    if (!passwordRegex.test(password)) {
      setPasswordError('Password must contain at least one uppercase letter, one lowercase letter, one number, and be at least 8 characters long');
      return false;
    }
    setPasswordError('');
    return true;
  };

  // Handle input changes for real-time validation
  const handleNameChange = () => {
    if (!isLogin) {
      validateName(nameRef.current.value);
    }
  };

  const handlePasswordChange = () => {
    validatePassword(passwordInputRef.current.value);
  };

  const submitHandler = async (event) => {
    event.preventDefault();

    const enteredEmail = emailInputRef.current.value;
    const enteredPassword = passwordInputRef.current.value;

    if (isLogin) {
      // Validate password for login
      if (!validatePassword(enteredPassword)) {
        onLoginFailure('password');
        return;
      }

      try {
        await dispatch(loginUser({ email: enteredEmail, password: enteredPassword })).unwrap();
        onLoginSuccess('login');
      } catch (err) {
        const errorMessage = err?.message || error || 'Login failed';
        if (errorMessage.toLowerCase().includes('email')) {
          onLoginFailure('email');
        } else if (errorMessage.toLowerCase().includes('password')) {
          onLoginFailure('password');
        } else {
          onLoginFailure('generic');
        }
      }
    } else {
      const enteredPasswordConfirmation = passwordConfirmationRef.current.value;
      const enteredName = nameRef.current.value;

      // Validate name and password for signup
      const isNameValid = validateName(enteredName);
      const isPasswordValid = validatePassword(enteredPassword);

      if (!isNameValid || !isPasswordValid) {
        onLoginFailure('validation');
        return;
      }

      // Check if passwords match
      if (enteredPassword !== enteredPasswordConfirmation) {
        setPasswordError('Passwords do not match');
        onLoginFailure('password');
        return;
      }

      try {
        await dispatch(
          registerUser({
            name: enteredName,
            email: enteredEmail,
            password: enteredPassword,
            password_confirmation: enteredPasswordConfirmation,
          })
        ).unwrap();
        onLoginSuccess('signup');
      } catch (err) {
        const errorMessage = err?.message || error || 'Registration failed';
        if (errorMessage.toLowerCase().includes('email')) {
          onLoginFailure('email');
        } else if (errorMessage.toLowerCase().includes('password')) {
          onLoginFailure('password');
        } else {
          onLoginFailure('generic');
        }
      }
    }
  };

  if (token) return null;

  return (
    <div className={classes['auth-wrapper']} ref={formRef}>
      <section className={classes.auth}>
        <h1>{isLogin ? 'Login' : 'Sign Up'}</h1>
        <form onSubmit={submitHandler}>
          <div className={classes.control}>
            <label htmlFor='email'>Your Email</label>
            <input type='email' id='email' required ref={emailInputRef} />
          </div>
          <div className={classes.control}>
            <label htmlFor='password'>Your Password</label>
            <input
              type='password'
              id='password'
              required
              ref={passwordInputRef}
              onChange={handlePasswordChange}
            />
            {passwordError && <p className={classes.error}>{passwordError}</p>}
          </div>
          {!isLogin && (
            <div className={classes.control}>
              <label htmlFor='password_confirmation'>Confirmation Password</label>
              <input
                type='password'
                id='password_confirmation'
                required
                ref={passwordConfirmationRef}
              />
            </div>
          )}
          {!isLogin && (
            <div className={classes.control}>
              <label htmlFor='name'>Full Name</label>
              <input
                type='text'
                id='name'
                required
                ref={nameRef}
                onChange={handleNameChange}
              />
              {nameError && <p className={classes.error}>{nameError}</p>}
            </div>
          )}
          <div className={classes.actions}>
            {!isLoading && (
              <button>{isLogin ? 'Login' : 'Create Account'}</button>
            )}
            {isLoading && <p>Sending Request...</p>}
            <button
              type='button'
              className={classes.toggle}
              onClick={switchAuthModeHandler}
            >
              {isLogin ? 'Create new account' : 'Login with existing account'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Login;