import axios from "axios";
import { LoginI,SignupI } from "@/types";


const url = process.env.NEXT_PUBLIC_API_URL;


const getToken = () => localStorage.getItem("token");


export const signupUser = async (data: FormData) => {
  try {
    const res = await axios.post(`${url}/signup`, data);
    localStorage.setItem("token", res.data.token);
    return res.data;
  } catch (error: any) {
    console.error("Signup error:", error);
    return error.response?.data || { message: "Signup failed." };
  }
};



export const login = async (formData: LoginI) => {
  try {
    const res = await axios.post(`${url}/login`, formData);
    localStorage.setItem("token", res.data.token);
    return res.data;
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
};


export const fetchUsers = async () => {
  try {
    const res = await axios.get(`${url}/dashboard`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return res.data.users;
  } catch (error) {
    console.error("Error while loading users:", error);
    return [];
  }
};


export const fetchUserById = async (id: string) => {
  try {
    const res = await axios.get(`${url}/userProfile/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return res.data.user;
  } catch (error) {
    console.error("Error while fetching user:", error);
    return null;
  }
};


export const updateUserById = async (id: string, updateData: any) => {
  try {
    const res = await axios.put(`${url}/admin/${id}`, updateData, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    console.log("updated user",res.data.user)
    return res.data.user;
  } catch (error) {
    console.error("Error while updating user:", error);
    return error;
  }
};


export const deleteUserById = async (id: string) => {
  try {
    const res = await axios.delete(`${url}/admin/${id}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    return res.data.message;
  } catch (error) {
    console.error("Error while deleting user:", error);
    return error;
  }
};

export const loadUser = async () => {
  const token = getToken();
  if (!token) return null;

  try {
    const res = await axios.get(`${url}/verifyUser`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    console.log("res data is",res.data)
    return res.data.user; 
  } catch (error) {
    console.error("User verification failed:", error);
    return null;
  }
};


export const addUser = async (data: FormData) => {
  try {
    const res = await axios.post(`${url}/signup`, data);
    return res.data;
  } catch (error: any) {
    console.error("addUser error:", error);
    return error.response?.data || { message: "addUser failed." };
  }
};