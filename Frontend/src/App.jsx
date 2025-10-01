import { Routes, Route, Navigate } from 'react-router-dom';
import EmailForm from './components/EmailForm';
import OTPForm from './components/OTPForm';
import Home from './components/Home';
import UserDetails from './components/UserDetailsForm';
// import socket from "./socket";

function App() {
  // socket.on("connect", ()=>{
  //   console.log("✅ Connected to WebSocket:", socket.id);
  //   socket.emit("message", "Hello from frontend");
  // });
  // socket.on("disconnect", () => {
  //   console.log("❌ Disconnected from WebSocket");
  // });

  // socket.on("message", (msg) => {
  //   console.log("📥 Received from server:", msg);
  // });

  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/email" element={<EmailForm />} />
        <Route path="/verify-otp" element={<OTPForm />} />
        <Route path="/user-details" element={<UserDetails />} />
        <Route path="/home" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;