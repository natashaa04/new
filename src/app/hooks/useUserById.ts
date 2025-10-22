import { useState, useEffect } from "react";
import { fetchUserById, updateUserById, deleteUserById } from "@/lib/axiosApi/user";
import { User } from "@/types";

export default function useUserById(id: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await fetchUserById(id);
        setUser(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = async (name: string, value: any) => {
    if (!user) return;

    
    if (name === "profilePhotoUrl") {
      setUploading(true);
      try {
        const updated = await updateUserById(user._id!, { ...user, profilePhotoUrl: value });
        setUser(updated);
      } catch (err) {
        console.error(err);
      } finally {
        setUploading(false);
      }
      return;
    }

    
    setUser((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const saveUser = async () => {
    if (!user?._id) return;
    setIsSaving(true);
    try {
      const updated = await updateUserById(user._id, user);
      setUser(updated);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteUser = async () => {
    if (!user?._id) return;
    setIsDeleting(true);
    try {
      await deleteUserById(user._id);
      setUser(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeleting(false);
    }
  };

return { user, loading, isSaving, isDeleting, uploading, handleChange, saveUser, deleteUser };
}
