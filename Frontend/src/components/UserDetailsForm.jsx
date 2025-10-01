// import { useState } from "react";
// import { updateUserDetails } from "../api";
// import { useNavigate } from "react-router-dom";

// function UserDetails({ user }) {
//   const user = JSON.parse(localStorage.getItem("user"));
//   const [name, setName] = useState(user?.name ||"");
//   const [phone, setPhone] = useState(user?.phone ||"");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();


//   const handleSave = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await updateUserDetails({
//         email: user?.email,
//         name,
//         phone,
//       });

//       if (response.success) {
//         localStorage.setItem("user", JSON.stringify(response.user));
//         setMessage("Details saved successfully ✅");
//         navigate("/home");
//       } else {
//         setMessage(response.message || "Failed to save details ❌");
//       }
//     } catch (error) {
//       setMessage("Error saving details ❌");
//     }
//   };

//   return (
//     <div className="user-details-container">
//       <h2>User Details</h2>
//       <form onSubmit={handleSave}>
//         {/* Email display */}
//         <div className="form-group">
//           <label>Email:</label>
//           <input type="text" value={user?.email || ""} disabled />
//         </div>

//         {/* Name input */}
//         <div className="form-group">
//           <label>Name:</label>
//           <input
//             type="text"
//             placeholder="Enter your name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />
//         </div>

//         {/* Phone input */}
//         <div className="form-group">
//           <label>Phone:</label>
//           <input
//             type="tel"
//             placeholder="Enter your phone number"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             required
//           />
//         </div>

//         <button type="submit" className="save-btn">
//           Save
//         </button>
//       </form>

//       {message && <p style={{ marginTop: "10px" }}>{message}</p>}
//     </div>
//   );
// }

// export default UserDetails;


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateUserDetails } from "../api";

function UserDetailsForm() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [name, setName] = useState(user?.name || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      const res = await updateUserDetails({
        email: user.email,
        name,
        phone,
      });

      if (res.success) {
        // Update stored user
        localStorage.setItem("user", JSON.stringify(res.user));
        setMessage("Details saved ✅ Redirecting...");
        setTimeout(() => navigate("/home"), 1000);
      } else {
        setMessage(res.message || "Failed to save ❌");
      }
    } catch (err) {
      setMessage("Error saving details ❌");
    }
  };

  return (
    <div className="user-details-container">
      <h2>Complete Your Profile</h2>
      <form onSubmit={handleSave}>
        {/* Email is locked */}
        <div className="form-group">
          <label>Email:</label>
          <input type="text" value={user?.email} disabled />
        </div>

        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="tel"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="save-btn">Save & Continue</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}

export default UserDetailsForm;
