"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "@/lib/axiosApi/user";
import { User } from "@/types";

export default function useUsers() {
  const {
    data: users = [],     // default empty array if undefined
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<User[]>({
    queryKey: ["users"],  
    queryFn: fetchUsers,  
      refetchOnMount: true,
  });

  if (isError) {
    console.error("Error fetching users:", error);
  }

  return { users, isLoading, refetch,isError };
}
