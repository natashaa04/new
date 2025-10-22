"use client";
import styles from "./login.module.css";
import { useRouter } from "next/navigation";
import Link from "next/link";
import useLogin from "../hooks/useLogin";

export default function Login() {
  const router = useRouter();

  const { isError, isPending, handleSubmit, formData, handleChange } = useLogin();
  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          name="email"
          placeholder="Email"
          className={styles.input}
          value={formData.email}
          onChange={(e) => handleChange(e)}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className={styles.input}
          value={formData.password}
          onChange={(e) => handleChange(e)}
          required
        />
        <button type="submit" className={styles.button} disabled={isPending}>
          {isPending ? ".." : "login"}
        </button>
        <p className={styles.signupText}>
          Don't have an account? <Link href="/signup">Signup</Link>
        </p>
        {isError && <p className={styles.message}>invalid email or password</p>}
      </form>
      <button>new button</button>
    </div>
  );
}
