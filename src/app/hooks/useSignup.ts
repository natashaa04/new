"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { signupUser } from "@/lib/axiosApi/user";
import { SignupI } from "@/types";
import { validateEmail, validatePassword } from "@/lib/utility/utility";

export const useSignup = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<SignupI>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "user",
    secretKey: "",
    profileImage: null,
  });

  const [message, setMessage] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (name === "profileImage" && files) {
      setFormData({ ...formData, profileImage: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateForm = () => {
    if (formData.firstName.trim().length < 3) {
      setMessage("First name must be at least 3 characters long.");
      return false;
    }
    if (formData.lastName.trim().length < 3) {
      setMessage("Last name must be at least 3 characters long.");
      return false;
    }
    if (!validateEmail(formData.email)) {
      setMessage("Invalid email format.");
      return false;
    }
    if (!validatePassword(formData.password)) {
      setMessage(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character."
      );
      return false;
    }
    if (!formData.profileImage) {
      setMessage("Profile image is required.");
      return false;
    }
    if (
      (formData.role === "admin" || formData.role === "superAdmin") &&
      !formData.secretKey
    ) {
      setMessage("Secret Key is required for Admin or SuperAdmin.");
      return false;
    }
    setMessage(""); 
    return true;
  };

  const {mutate,isError,isPending} = useMutation({
    mutationFn: async () => {
      const data = new FormData();
      data.append("firstName", formData.firstName);
      data.append("lastName", formData.lastName);
      data.append("email", formData.email);
      data.append("password", formData.password);
      data.append("role", formData.role);
      if (formData.secretKey) data.append("secretKey", formData.secretKey);
      data.append("profileImage", formData.profileImage!);
      return signupUser(data);
    },
    onSuccess: () => {
      router.push("/dashboard");
    },
    onError: (err: any) => {
      setMessage(err.message || "Signup failed.");
    },
  });

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
       mutate();
  };



  return {
    formData,
    message,
    handleChange,
    handleSignupSubmit,
    isPending
  };
};
