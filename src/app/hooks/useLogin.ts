"use client"

import { login } from "@/lib/axiosApi/user";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import React, { useState } from "react";


export default function useLogin() {
  const [formData, setFormData] = useState({
    email:"",
    password:""
  });
  

  const router = useRouter();

 const { isError, isPending, mutate } = useMutation({
    mutationFn: async () => {
      return await login(formData);
    },
    onSuccess(data, variables, onMutateResult, context) {
      router.push("/dashboard");
    },
  });

  const handleChange=(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>)=>{
    const { name, value } = e.target as HTMLInputElement;

       setFormData({...formData,[name]:value})
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };
  return { isError, isPending, handleSubmit,formData,handleChange};
}