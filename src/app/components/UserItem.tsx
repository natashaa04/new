"use client";

import { User } from "@/types";
import Link from "next/link";
import styles from "../dashboard/dashboard.module.css";

interface Props {
  user: User;
}

export default function UserItem({ user }: Props) {
  return (
    <li className={styles.userItem}>
      <img
        src={user.profilePhotoUrl || "/defaultProfile.jpg"}
        alt={user.firstName}
        className={styles.userImg}
      />
      <Link href={`/userProfile/${user._id}`} className={styles.userInfo}>
        <div>
          <strong>{user.firstName}</strong> <br />
          {user.email}
        </div>
      </Link>
    </li>
  );
}
