"use client";

import { User } from "@/types";
import styles from "../dashboard/dashboard.module.css";

interface Props {
  currentUser: User;
  onLogout: () => void;
  onAddUser: () => void;
}

export default function CurrentUserCard({ currentUser, onLogout, onAddUser }: Props) {
  return (
    <div className={styles.currentUserWrapper}>
      <div className={styles.userInfoSection}>
        <img
          src={currentUser.profilePhotoUrl || "/defaultProfile.jpg"}
          alt={currentUser.firstName}
          className={styles.currentUserImg}
        />
        <div className={styles.currentUserInfo}>
          <p>
            <strong>Name:</strong> {currentUser.firstName} {currentUser.lastName}
          </p>
          <p>
            <strong>Email:</strong> {currentUser.email}
          </p>
          <p>
            <strong>Role:</strong> {currentUser.role}
          </p>
        </div>
      </div>
      <div className={styles.buttons}>
        {currentUser.role === "superAdmin" && (
          <button className={styles.addButton} onClick={onAddUser}>
            Add User
          </button>
        )}
        <button className={styles.logoutButton} onClick={onLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
