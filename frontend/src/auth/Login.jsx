import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const sendOTP = async () => {
    try {
      await API.post("accounts/send-otp/", { email });
      navigate("/verify-otp", { state: { email } });
    } catch {
      alert("Failed to send OTP");
    }
  };
  return (
    <div className="auth-container">
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={sendOTP}>Send OTP</button>
    </div>
  );
}

export default Login;
