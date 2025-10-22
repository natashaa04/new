"use client";

import styles from "./signup.module.css";
import { useSignup } from "../hooks/useSignup";

export default function Signup() {
  const {formData, message,
     handleChange, 
    handleSignupSubmit:handleSubmit, 
    isPending: isLoading} = useSignup();

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          className={styles.input}
        />
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className={styles.select}
        >
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="superAdmin">SuperAdmin</option>
        </select>
        {(formData.role === "admin" || formData.role === "superAdmin") && (
          <input
            type="text"
            name="secretKey"
            placeholder="Secret Key"
            value={formData.secretKey}
            onChange={handleChange}
            className={styles.input}
          />
        )}
        <input
          type="file"
          name="profileImage"
          accept="image/*"
          onChange={handleChange}
          className={styles.input}
        />
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? "Signing up..." : "Signup"}
        </button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
