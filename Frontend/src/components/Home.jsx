// frontend/src/components/Home.jsx
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { getGuestData, saveGuestData, getUserData } from "../api";

// function Home() {
//   const [user, setUser] = useState(null); // logged-in user
//   const [A, setA] = useState("");
//   const [B, setB] = useState("");
//   const [C, setC] = useState("");
//   const navigate = useNavigate();

//   // Load data on mount
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         if (user) {
//           // Logged-in → load from DB
//           const res = await getUserData();
//           if (res.success) {
//             setA(res.data.A || "");
//             setB(res.data.B || "");
//             setC(res.data.C || "");
//           }
//         } else {
//           // Guest → load from cookies
//           const res = await getGuestData();
//           if (res.success && res.data) {
//             setA(res.data.A || "");
//             setB(res.data.B || "");
//             setC(res.data.C || "");
//           }
//         }
//       } catch (err) {
//         console.error("Error fetching data:", err);
//       }
//     };
//     fetchData();
//   }, [user]);

//   // Handle save
//   const handleSave = async () => {
//     if (user) {
//       // TODO: call API to update MongoDB user data
//       console.log("Save user data to DB", { A, B, C });
//     } else {
//       await saveGuestData({ A, B, C });
//     }
//   };

//   return (
//     <div className="home-container">
//       {/* Header */}
//       <header className="header">
//         <div className="avatar">
//           {user ? user.email.charAt(0).toUpperCase() : "G"}
//         </div>
//         <button
//           className="getin-btn"
//           onClick={() => navigate("/")}
//         >
//           Get In
//         </button>
//       </header>

//       {/* Body */}
//       <main className="form-area">
//         <h2>Enter Your Data</h2>
//         <div className="input-group">
//           <label>A:</label>
//           <input value={A} onChange={(e) => setA(e.target.value)} />
//         </div>
//         <div className="input-group">
//           <label>B:</label>
//           <input value={B} onChange={(e) => setB(e.target.value)} />
//         </div>
//         <div className="input-group">
//           <label>C:</label>
//           <input value={C} onChange={(e) => setC(e.target.value)} />
//         </div>
//         <button onClick={handleSave}>Save</button>
//       </main>
//     </div>
//   );
// }

// export default Home;


// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Cookies from "js-cookie";
// import API from "../api";

// function Home() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(() => {
//     const stored = localStorage.getItem("user");
//     return stored ? JSON.parse(stored) : null;
//   });

//   const [inputs, setInputs] = useState({ A: "", B: "", C: "" });
//   const [message, setMessage] = useState("");

//   // Load data on mount
//   useEffect(() => {
//     if (user) {
//       // Fetch from DB
//       API.get("/user-data", { params: { email: user.email } })
//         .then((res) => {
//           if (res.data.success && res.data.user) {
//             setInputs({
//               A: res.data.user.A || "",
//               B: res.data.user.B || "",
//               C: res.data.user.C || "",
//             });
//           }
//         })
//         .catch(() => setMessage("Failed to load user data ❌"));
//     } else {
//       // Guest → fetch from cookies
//       const guestData = Cookies.get("guest_data");
//       if (guestData) {
//         try {
//           setInputs(JSON.parse(guestData));
//         } catch {
//           console.error("Invalid guest_data cookie");
//         }
//       }
//     }
//   }, [user]);

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setInputs((prev) => ({ ...prev, [name]: value }));
//   };

//   // Save button clicked
//   const handleSave = async () => {
//     if (user) {
//       try {
//         const res = await API.post("/save-user-data", {
//           email: user.email,
//           A: inputs.A,
//           B: inputs.B,
//           C: inputs.C,
//         });
//         if (res.data.success) setMessage("Saved to DB ✅");
//       } catch (err) {
//         setMessage("Error saving to DB ❌");
//       }
//     } else {
//       // Save to cookies (30 days)
//       Cookies.set("guest_data", JSON.stringify(inputs), { expires: 30 });
//       setMessage("Saved to cookies ✅");
//     }
//   };

//   return (
//     <div className="home-container">
//       {/* Header */}
//       <header className="home-header">
//         <div className="avatar">
//           {user ? user.name?.charAt(0).toUpperCase() : "?"}
//         </div>
//         <button className="getin-btn" onClick={() => navigate("/email")}>
//           {user ? "Logout" : "Get In"}
//         </button>
//       </header>

//       {/* Main inputs */}
//       <main className="home-main">
//         <h2>Welcome {user ? user.name : "Guest"}</h2>
//         <div className="form-group">
//           <label>A:</label>
//           <input
//             type="text"
//             name="A"
//             value={inputs.A}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="form-group">
//           <label>B:</label>
//           <input
//             type="text"
//             name="B"
//             value={inputs.B}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="form-group">
//           <label>C:</label>
//           <input
//             type="text"
//             name="C"
//             value={inputs.C}
//             onChange={handleChange}
//           />
//         </div>

//         <button onClick={handleSave} className="save-btn">
//           Save
//         </button>
//         {message && <p>{message}</p>}
//       </main>
//     </div>
//   );
// }

// export default Home;



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import API from "../api";

function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const [inputs, setInputs] = useState({ A: "", B: "", C: "" });
  const [message, setMessage] = useState("");

  // Load data on mount
  useEffect(() => {
    if (user) {
      // Fetch from DB
      API.get("/user-data", { params: { email: user.email } })
        .then((res) => {
          if (res.data.success && res.data.user) {
            setInputs({
              A: res.data.user.A || "",
              B: res.data.user.B || "",
              C: res.data.user.C || "",
            });
          }
        })
        .catch(() => setMessage("Failed to load user data ❌"));
    } else {
      // Guest → fetch from cookies
      const guestData = Cookies.get("guest_data");
      if (guestData) {
        try {
          setInputs(JSON.parse(guestData));
        } catch {
          console.error("Invalid guest_data cookie");
        }
      }
    }
  }, [user]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  // Save button clicked
  const handleSave = async () => {
    if (user) {
      try {
        const res = await API.post("/save-user-data", {
          email: user.email,
          A: inputs.A,
          B: inputs.B,
          C: inputs.C,
        });
        if (res.data.success) setMessage("Saved to DB ✅");
      } catch (err) {
        setMessage("Error saving to DB ❌");
      }
    } else {
      // Save to cookies (30 days)
      Cookies.set("guest_data", JSON.stringify(inputs), { expires: 30 });
      setMessage("Saved to cookies ✅");
    }
  };

  // Handle Get In / Logout button
  const handleGetInOrLogout = () => {
    if (user) {
      // Logout
      localStorage.removeItem("user");
      Cookies.remove("guest_data");
      setUser(null);
      setInputs({ A: "", B: "", C: "" });
      navigate("/"); // go back to landing page (signed out)
    } else {
      // Start login flow
      navigate("/email");
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="avatar">
          {user ? user.name?.charAt(0).toUpperCase() : "?"}
        </div>
        <button className="getin-btn" onClick={handleGetInOrLogout}>
          {user ? "Logout" : "Get In"}
        </button>
      </header>

      {/* Main inputs */}
      <main className="home-main">
        <h2>Welcome {user ? user.name : "Guest"}</h2>
        <div className="form-group">
          <label>A:</label>
          <input
            type="text"
            name="A"
            value={inputs.A}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>B:</label>
          <input
            type="text"
            name="B"
            value={inputs.B}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>C:</label>
          <input
            type="text"
            name="C"
            value={inputs.C}
            onChange={handleChange}
          />
        </div>

        <button onClick={handleSave} className="save-btn">
          Save
        </button>
        {message && <p>{message}</p>}
      </main>
    </div>
  );
}

export default Home;
