import "./Register.css";
import { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [errors, setErrors] = useState({});

  const patterns = {
    name: /^[a-zA-Z\s]{2,50}$/,
    username: /^[a-zA-Z0-9_]{3,20}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
  };

  const messages = {
    nameRequired: "Full Name is required",
    nameInvalid: "Full Name must be 2-50 characters (letters and spaces only)",
    usernameRequired: "Username is required",
    usernameInvalid: "Username: 3-20 characters (letters, numbers, underscore)",
    emailRequired: "Email is required",
    emailInvalid: "Please enter a valid email address",
    passwordRequired: "Password is required",
    passwordInvalid: "Password: min 8 chars (letters and numbers)",
    confirmRequired: "Please confirm your password",
    confirmMismatch: "Passwords do not match",
    termsRequired: "You must agree to the terms and conditions",
  };

  const validateField = (fieldName, value, pattern, requiredMsg, invalidMsg) => {
    const trimmedValue = value.trim();
    if (trimmedValue === "") {
      setErrors((prev) => ({ ...prev, [fieldName]: requiredMsg }));
      return false;
    } else if (!pattern.test(trimmedValue)) {
      setErrors((prev) => ({ ...prev, [fieldName]: invalidMsg }));
      return false;
    } else {
      setErrors((prev) => ({ ...prev, [fieldName]: "" }));
      return true;
    }
  };

  const validatePasswordMatch = () => {
    if (formData.confirmPassword.trim() === "") {
      setErrors((prev) => ({ ...prev, confirmPassword: messages.confirmRequired }));
      return false;
    } else if (formData.confirmPassword !== formData.password) {
      setErrors((prev) => ({ ...prev, confirmPassword: messages.confirmMismatch }));
      return false;
    } else {
      setErrors((prev) => ({ ...prev, confirmPassword: "" }));
      return true;
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;
    setFormData((prev) => ({ ...prev, [name]: fieldValue }));

    // Real-time validation for fields with errors
    if (errors[name]) {
      if (name === "confirmPassword") {
        validatePasswordMatch();
      } else if (name === "fullName") {
        validateField(name, value, patterns.name, messages.nameRequired, messages.nameInvalid);
      } else if (name === "username") {
        validateField(name, value, patterns.username, messages.usernameRequired, messages.usernameInvalid);
      } else if (name === "email") {
        validateField(name, value, patterns.email, messages.emailRequired, messages.emailInvalid);
      } else if (name === "password") {
        validateField(name, value, patterns.password, messages.passwordRequired, messages.passwordInvalid);
        if (formData.confirmPassword) validatePasswordMatch();
      }
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    if (name === "fullName") {
      validateField(name, value, patterns.name, messages.nameRequired, messages.nameInvalid);
    } else if (name === "username") {
      validateField(name, value, patterns.username, messages.usernameRequired, messages.usernameInvalid);
    } else if (name === "email") {
      validateField(name, value, patterns.email, messages.emailRequired, messages.emailInvalid);
    } else if (name === "password") {
      validateField(name, value, patterns.password, messages.passwordRequired, messages.passwordInvalid);
      if (formData.confirmPassword) validatePasswordMatch();
    } else if (name === "confirmPassword") {
      validatePasswordMatch();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isNameValid = validateField(
      "fullName",
      formData.fullName,
      patterns.name,
      messages.nameRequired,
      messages.nameInvalid
    );
    const isUsernameValid = validateField(
      "username",
      formData.username,
      patterns.username,
      messages.usernameRequired,
      messages.usernameInvalid
    );
    const isEmailValid = validateField(
      "email",
      formData.email,
      patterns.email,
      messages.emailRequired,
      messages.emailInvalid
    );
    const isPasswordValid = validateField(
      "password",
      formData.password,
      patterns.password,
      messages.passwordRequired,
      messages.passwordInvalid
    );
    const isConfirmValid = validatePasswordMatch();
    const isTermsValid = formData.terms;

    if (!isTermsValid) {
      setErrors((prev) => ({ ...prev, terms: messages.termsRequired }));
    } else {
      setErrors((prev) => ({ ...prev, terms: "" }));
    }

    if (
      isNameValid &&
      isUsernameValid &&
      isEmailValid &&
      isPasswordValid &&
      isConfirmValid &&
      isTermsValid
    ) {
      alert("✓ Registration successful!");
      clearForm();
    } else {
      alert("Please fix all errors before submitting");
    }
  };

  const clearForm = () => {
    setFormData({
      fullName: "",
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
      terms: false,
    });
    setErrors({});
  };

  return (
    <div className="register-form">
      <form id="registerForm" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <div className="input-box">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.fullName ? "error" : ""}
            required
          />
          <i className="bx bxs-user"></i>
          {errors.fullName && <span className="error-message">{errors.fullName}</span>}
        </div>

        <div className="input-box">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.email ? "error" : ""}
            required
          />
          <i className="bx bxs-envelope"></i>
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="input-box">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.username ? "error" : ""}
            required
          />
          <i className="bx bxs-user-circle"></i>
          {errors.username && <span className="error-message">{errors.username}</span>}
        </div>

        <div className="input-box">
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.password ? "error" : ""}
            required
          />
          <i className="bx bxs-lock-alt"></i>
          {errors.password && <span className="error-message">{errors.password}</span>}
        </div>

        <div className="input-box">
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            className={errors.confirmPassword ? "error" : ""}
            required
          />
          <i className="bx bxs-lock"></i>
          {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
        </div>

        <div className="checkbox">
          <input
            type="checkbox"
            id="terms"
            name="terms"
            checked={formData.terms}
            onChange={handleChange}
            required
          />
          <label htmlFor="terms">I agree with the terms and conditions</label>
          {errors.terms && <span className="error-message">{errors.terms}</span>}
        </div>

        <div className="register-btn">
          <button type="submit" className="btn-submit">
            Register
          </button>
          <button type="button" className="clear-btn" onClick={clearForm}>
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}