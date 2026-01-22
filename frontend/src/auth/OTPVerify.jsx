import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../api/axios";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/royal.css";

function OTPVerify() {
  const [otp, setOtp] = useState("");
  const { login } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state.email;

  const verifyOTP = async () => {
    try {
      const res = await API.post("accounts/verify-otp/", {
        email,
        otp,
      });
      login(res.data);
      navigate("/");
    } catch {
      alert("Invalid OTP");
    }
  };

  return (
    <div className="auth-container">
      <h2>Verify OTP</h2>
      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <button onClick={verifyOTP}>Verify</button>
    </div>
  );
}

export default OTPVerify;
