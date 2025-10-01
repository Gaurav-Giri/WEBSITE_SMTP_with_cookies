// import { useState, useEffect } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import { verifyOTP } from '../api';
// import API from "../api";

// function OTPForm({email}) {
//   const [otp, setOtp] = useState('');
//   const [message, setMessage] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [email, setEmail] = useState('');
//   const [timer, setTimer] = useState(300); // 5 minutes in seconds
//   const location = useLocation();
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (location.state?.email) {
//       setEmail(location.state.email);
//     } else {
//       navigate('/');
//     }
//   }, [location, navigate]);

//   useEffect(() => {
//     const countdown = setInterval(() => {
//       setTimer((prevTimer) => {
//         if (prevTimer <= 1) {
//           clearInterval(countdown);
//           return 0;
//         }
//         return prevTimer - 1;
//       });
//     }, 1000);

//     return () => clearInterval(countdown);
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const response = await verifyOTP({ email, otp });
//       if (response.success) {
//         navigate('/welcome', { state: { user: response.user } });
//       } else {
//         setError(response.message || 'Invalid OTP');
//       }
//     } catch (err) {
//       setError('An error occurred. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };



//   const formatTime = (seconds) => {
//     const mins = Math.floor(seconds / 60);
//     const secs = seconds % 60;
//     return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
//   };


//   return (
//     <div className="form-container">
//       <h2>Verify OTP</h2>
//       <p className="email-display">OTP sent to: {email}</p>
//       <p className="timer">Time remaining: {formatTime(timer)}</p>
//       {timer === 0 && (
//         <p className="error">OTP expired. Please request a new one.</p>
//       )}
//       <form onSubmit={handleSubmit}>
//         <div className="form-group">
//           <label htmlFor="otp">Enter OTP</label>
//           <input
//             type="text"
//             id="otp"
//             value={otp}
//             onChange={(e) => setOtp(e.target.value)}
//             required
//             placeholder="Enter 6-digit OTP"
//             maxLength="6"
//           />
//         </div>
//         {error && <p className="error">{error}</p>}
//         <button type="submit" disabled={loading || timer === 0}>
//           {loading ? 'Verifying...' : 'Verify OTP'}
//         </button>
//       </form>
//     </div>
//   );
// }

// export default OTPForm;



// import { useState } from "react";
// import { useNavigate , useLocation} from "react-router-dom";
// import { verifyOTP } from "../api";

// function OTPVerification() {
//   const location = useLocation();
//   const email = location.state?.email;
//   const [otp, setOtp] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await verifyOTP(email, otp);

//       if (res.success) {
//         setMessage("OTP verified ✅");

//         // Save user in localStorage
//         localStorage.setItem("user", JSON.stringify(res.user));

//         // If missing details → go to UserDetailsForm
//         if (res.requiresDetails) {
//           navigate("/user-details");
//         } else {
//           navigate("/home");
//         }
//       } else {
//         setMessage(res.message || "OTP verification failed ❌");
//       }
//     } catch (error) {
//       console.error("Error verifying OTP:", error);
//       setMessage("Something went wrong ❌");
//     }
//   };

//   return (
//     <div className="otp-container">
//       <h2>Enter OTP</h2>
//       <form onSubmit={handleVerify}>
//         <input
//           type="text"
//           placeholder="Enter OTP"
//           value={otp}
//           onChange={(e) => setOtp(e.target.value)}
//           required
//         />
//         <button type="submit">Verify OTP</button>
//       </form>
//       {message && <p>{message}</p>}
//     </div>
//   );
// }

// export default OTPVerification;



import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { verifyOTP } from "../api";

function OTPVerification() {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // Get email passed from EmailForm
  const email = location.state?.email;

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      const res = await verifyOTP(email, otp);

      if (res.success) {
        setMessage("OTP verified ✅");

        // Save user in localStorage
        localStorage.setItem("user", JSON.stringify(res.user));

        // Redirect
        if (res.requiresDetails) {
          navigate("/user-details");
        } else {
          navigate("/home");
        }
      } else {
        setMessage(res.message || "OTP verification failed ❌");
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      setMessage("Something went wrong ❌");
    }
  };

  return (
    <div className="otp-container">
      <h2>Enter OTP</h2>
      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />
        <button type="submit">Verify OTP</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default OTPVerification;
