import {
  deleteUserById,
  fetchUserById,
  updateUserById,
} from "@/lib/axiosApi/user";
import { User } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function useProfile(id: string) {
  const [user, setUser] = useState<User | null>(null);
  const [uploading, setUploading] = useState<boolean>(false);

  const router = useRouter();

  const {
    data,
    isError: fetchUserError,
    isLoading: fetchUserLoading,
  } = useQuery({
    queryKey: ["FetchUser"],
    queryFn: () => fetchUserById(id),
    refetchOnMount: true,
  });

  useEffect(() => {
    setUser(data);
  }, [data]);

  const {
    mutate: updateMUtate,
    isError: updateIsError,
    isPending: isSaving,
  } = useMutation({
    mutationFn: async () => {
      return updateUserById(id, user);
    },
    onSuccess: (data) => {
      alert("user data updated succesfully");
      setUser(data);
    },
    onError: (error) => {
      alert("failed to update user");
      console.log("error while updating data", error);
    },
  });

  const {
    mutate: deleteMutate,
    isError: DeleteIsError,
    isPending: isDeleting,
  } = useMutation({
    mutationFn: async () => {
      return deleteUserById(id);
    },
    onSuccess: (data) => {
      alert("user deleted successfully");
      setUser(null);
      router.push("/dashboard");
    },
    onError: (error) => {
      alert("failed to update user");
      console.log("error while updating data", error);
    },
  });

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as HTMLInputElement;

    if (name === "profilePhotoUrl" && files && files[0]) {
      setUploading(true);
      const file = files[0];
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = () => {
        setUser((prev) =>
          prev ? { ...prev, profilePhotoUrl: reader.result as string } : prev
        );
        setUploading(false);
      };
      return;
    }

    setUser((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleSave = async () => {
    updateMUtate();
  };
  const handleDelete = async () => {
    if (!user?._id) return;
    deleteMutate();
  };

  return {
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
  };
}
