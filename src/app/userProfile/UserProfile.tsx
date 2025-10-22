"use client";

import Image from "next/image";
import styles from "./userProfile.module.css";
import useProfile from "../hooks/useProfile";
import useCurrentUser from "../hooks/useCurrentUser";
import { useRouter } from "next/navigation";

interface UserProfileProps {
  id: string;
}

export default function UserProfile({ id }: UserProfileProps) {
  const {
    user,
    fetchUserError,
    fetchUserLoading,
    handleChange,
    handleSave,
    handleDelete,
    isDeleting,
    DeleteIsError,
    updateIsError,
    isSaving,
    uploading,
  } = useProfile(id);

  const {
    currentUser: loggedInUser,
    isLoading: loggedInUserLoading,
    refetch,
    isError,
  } = useCurrentUser();
  const isAdmin = loggedInUser?.role === "admin";

  console.log(isAdmin);

  const router = useRouter();

  if (!loggedInUser) router.push("/login");
  if (fetchUserLoading) return <div>Loading profile...</div>;
  if (!user) return <div>User not found</div>;

  const formattedDob = user.dob
    ? new Date(user.dob).toISOString().split("T")[0]
    : "";

  return (
    <div className={styles.container}>
      <div className={styles.photoSection}>
        <div className={styles.photoWrapper}>
          <Image
            src={user.profilePhotoUrl || "/defaultProfile.jpg"}
            alt={`${user.firstName || ""} ${user.lastName || ""}`}
            width={150}
            height={150}
            className={styles.profileImg}
          />
          {uploading && <div className={styles.overlay}>Uploading...</div>}
        </div>

        {isAdmin && (
          <label className={styles.uploadLabel}>
            Change Photo
            <input
              type="file"
              name="profilePhotoUrl"
              accept="image/*"
              onChange={handleChange}
              style={{ display: "none" }}
            />
          </label>
        )}
      </div>

      <h2 className={styles.heading}>User Profile</h2>

      <div className={styles.details}>
        <label>
          First Name:
          <input
            name="firstName"
            value={user.firstName || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Last Name:
          <input
            name="lastName"
            value={user.lastName || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Email:
          <input
            name="email"
            value={user.email || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Phone:
          <input
            name="phoneNumber"
            value={user.phoneNumber || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Father’s Name:
          <input
            name="fatherName"
            value={user.fatherName || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Mother’s Name:
          <input
            name="motherName"
            value={user.motherName || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Date of Birth:
          <input
            type="date"
            name="dob"
            value={formattedDob}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Gender:
          <input
            name="gender"
            value={user.gender || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Blood Group:
          <input
            name="bloodGroup"
            value={user.bloodGroup || ""}
            onChange={handleChange}
            readOnly={!isAdmin}
          />
        </label>
        <label>
          Role:
          <select name="role" value={user.role} onChange={handleChange}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="superAdmin">SuperAdmin</option>
          </select>
        </label>
      </div>

      {isAdmin && (
        <div className={styles.buttonGroup}>
          <button
            className={styles.saveButton}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            className={styles.deleteButton}
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? "Deleting..." : "Delete User"}
          </button>
        </div>
      )}
    </div>
  );
}
