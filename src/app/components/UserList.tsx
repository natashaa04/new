"use client";

import { User } from "@/types";
import UserItem from "./UserItem";
import styles from "../dashboard/dashboard.module.css";


interface Props {
  users: User[];
}

export default function UserList({ users }: Props) {
  return (
    <ul className={styles.userList}>
      {users.map((user) => (
        <UserItem key={user._id} user={user} />
      ))}
    </ul>
  );
}
