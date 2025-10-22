"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./addUser.module.css";
import { addUser} from "@/lib/axiosApi/user";
import { SignupI } from "@/types";
import { validateEmail, validatePassword } from "@/lib/utility/utility";

interface UserFormProps {
  onSuccess?: () => void;
}

export default function AddUser({ onSuccess }: UserFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<SignupI>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
    secretKey: "",
    profileImage: null,
  });

  const [message, setMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (name === "profileImage" && files) {
      setFormData({ ...formData, profileImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateEmail(formData.email)) {
      setMessage("Invalid email format.");
      return;
    }

    if (!validatePassword(formData.password)) {
      setMessage(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character."
      );
      return;
    }

    if (!formData.profileImage) {
      setMessage("Profile image is required.");
      return;
    }

    if (
      (formData.role === "admin" || formData.role === "superAdmin") &&
      !formData.secretKey
    ) {
      setMessage("Secret Key is required for Admin or SuperAdmin.");
      return;
    }

    try {
      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("role", formData.role);
      if (formData.secretKey) data.append("secretKey", formData.secretKey);
      data.append("profileImage", formData.profileImage);

      await addUser(data);

      if (onSuccess) {
        onSuccess(); 
      } else {
        router.push("/dashboard"); 
      }
    } catch (err: any) {
      setMessage(err.message || "Failed to add user.");
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>User Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
          required
          className={styles.input}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
          required
          className={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          className={styles.input}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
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
            required
          />
        )}
        <input
          type="file"
          name="profileImage"
          accept="image/*"
          onChange={handleChange}
          className={styles.input}
          required
        />
        <button type="submit" className={styles.button}>
          Submit
        </button>
      </form>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
