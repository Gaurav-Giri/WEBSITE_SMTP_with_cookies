import { io } from "socket.io-client";

let socketURL;

if (window.location.hostname === "localhost") {
  socketURL = "http://localhost:5000";
} else if (window.location.hostname.endsWith("devtunnels.ms")) {
//   socketURL = "https://ppjqq76x-5000.inc1.devtunnels.ms";
    socketURL = `https://${window.location.hostname.replace("3000", "5000")}`;
} else {
  socketURL = `http://${window.location.hostname}:5000`;
}

const socket = io(socketURL, {
  transports: ["websocket", "polling"],
  withCredentials: true
});

export default socket;
