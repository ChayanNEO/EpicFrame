import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";
import signupBg from "/public/eventmain.jpeg";
import { registerUser } from "../services.api/authApi";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "attendee",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [agree, setAgree] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    //  Client-side validation
    if (!formData.username || !formData.email || !formData.password) {
      setMessage("⚠️ All fields are required.");
      return;
    }
    if (formData.password.length < 6) {
      setMessage("⚠️ Password must be at least 6 characters.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage("⚠️ Passwords do not match.");
      return;
    }
    if (!agree) {
      setMessage("⚠️ You must agree to the terms & conditions.");
      return;
    }

    setLoading(true);

    try {
      const res = await registerUser({
        name: formData.username,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });

      login(res.data);
      setMessage("✅ Account created successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error while registering:", error);
      setMessage(error.response?.data?.message || "❌ Failed to register user.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup">
      <img src={signupBg} alt="signup" className="signup__img" />

      <form className="signup__form" onSubmit={handleSubmit}>
        <h1 className="signup__title">Sign Up</h1>

        <div className="signup__content">
          <div className="signup__box">
            <i className="bx bx-user"></i>
            <div className="signup__box-input">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                className="signup__input"
                autoComplete="off"
              />
              <label className="signup__label">Username</label>
            </div>
          </div>

          <div className="signup__box">
            <i className="bx bx-envelope"></i>
            <div className="signup__box-input">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="signup__input"
                autoComplete="off"
              />
              <label className="signup__label">Email</label>
            </div>
          </div>

          <div className="signup__box">
            <i className="ri-lock-2-line signup__icon"></i>
            <div className="signup__box-input">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="signup__input"
                autoComplete="off"
              />
              <label className="signup__label">Password</label>
              <i
                className={`signup__eye ${
                  showPassword ? "ri-eye-line" : "ri-eye-off-line"
                }`}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>
          </div>

          <div className="signup__box">
            <i className="ri-lock-password-line signup__icon"></i>
            <div className="signup__box-input">
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="signup__input"
                autoComplete="off"
              />
              <label className="signup__label">Confirm Password</label>
            </div>
          </div>

          <div className="signup__box">
            <div className="signup__box-input">
              <label className="signup__label" style={{ position: "static", display: "block", marginBottom: "6px" }}>
                I am signing up as
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="signup__input"
              >
                <option value="attendee">Attendee</option>
                <option value="organizer">Organizer</option>
                <option value="sponsor">Sponsor / Exhibitor</option>
              </select>
            </div>
          </div>
        </div>

        <div className="signup__check">
          <div className="signup__check-group">
            <input
              type="checkbox"
              className="signup__check-input"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label className="signup__check-label">
              I agree to the terms & conditions
            </label>
          </div>
        </div>

        <button
          type="submit"
          className="signup__button"
          disabled={loading || !agree}
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>

        {message && <p style={{ textAlign: "center" }}>{message}</p>}

        <p className="signup__register">
          Already have an account? <a href="./Login">Login</a>
        </p>
      </form>
    </div>
  );
};

export default Signup;
