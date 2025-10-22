"use client";

import { useQuery } from "@tanstack/react-query";
import { loadUser } from "@/lib/axiosApi/user";
import { User } from "@/types";

export default function useCurrentUser() {
  const {
    data: currentUser = null, 
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery<User>({
    queryKey: ["currentUser"],  
    queryFn: loadUser,          
    staleTime: 1000 * 60 * 5,  
  });

  if (isError) {
    console.error("Error loading current user:", error);
  }

  return { currentUser, isLoading, refetch,isError };
}
