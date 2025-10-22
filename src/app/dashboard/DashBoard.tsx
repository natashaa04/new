"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";
import useCurrentUser from "../hooks/useCurrentUser";
import useUsers from "../hooks/useUsers";

export default function Dashboard() {
  const router = useRouter();
  const { currentUser, isLoading: loadingUser,isError:userError} = useCurrentUser();
  const { users, isLoading: loadingUsers,isError:loadUsersError } = useUsers();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const handleAddUser = () => {
    router.push("/addUser");
  };

  if (loadingUser || loadingUsers) return <div>Loading users...</div>;
  if (userError || !currentUser) return <div>cannot load user</div>
  
   if(loadUsersError) return <h1>Error while fetching users</h1>
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.currentUserWrapper}>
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

        <div>
          {currentUser.role === "superAdmin" && (
            <button className={styles.addButton} onClick={handleAddUser}>
              Add User
            </button>
          )}
          <button className={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <ul className={styles.userList}>
        {users.map((user) => (
          <li key={user._id} className={styles.userItem}>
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
        ))}
      </ul>
      <button>new button</button>
    </div>
  );
}
