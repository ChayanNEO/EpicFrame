import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // for redirect
import "./Login.css";
import loginBg from "/public/event_manage.jpg";
import { loginUser } from "../services.api/authApi";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await loginUser({
        email: formData.email.trim(),
        password: formData.password.trim(),
      });

      login(response.data);
      setMessage("✅ Login successful!");
      navigate("/");
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);
      setMessage(
        error.response?.data?.message || "❌ Invalid credentials!"
      );
    }
  };


  return (
    <div className="login">
      <img src={loginBg} alt="login" className="login__img" />

      <form className="login__form" onSubmit={handleSubmit}>
        <h1 className="login__title">Login</h1>

        <div className="login__content">
          <div className="login__box">
            <i className="bx bx-user"></i>
            <div className="login__box-input">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="login__input"
                placeholder=""
              />
              <label className="login__label">Email</label>
            </div>
          </div>

          <div className="login__box">
            <i className="ri-lock-2-line login__icon"></i>
            <div className="login__box-input">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="login__input"
                placeholder=""
              />
              <label className="login__label">Password</label>
              <i
                className={`login__eye ${showPassword ? "ri-eye-line" : "ri-eye-off-line"}`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>
          </div>
        </div>

        <div className="login__check">
          <div className="login__check-group">
            <input type="checkbox" className="login__check-input" />
            <label className="login__check-label">Remember me</label>
          </div>
          <a href="#" className="login__forgot">Forgot Password?</a>
        </div>

        <button type="submit" className="login__button">
          Login
        </button>

        {message && <p style={{ textAlign: "center" }}>{message}</p>}

        <p className="login__register"> Don't have an account? <a href="./Signup">Register</a> </p>
      </form>
    </div>
  );
};

export default Login;
