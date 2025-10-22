"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AddUser from "./AddUser";
import { loadUser } from "@/lib/axiosApi/user";

export default function AddUserPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await loadUser(); 
        if (!user || user.role !== "superAdmin") {
          router.push("/dashboard"); 
        } else {
          setAuthorized(true);
        }
      } catch (err) {
        console.error(err);
        router.push("/dashboard");
      }
    };

    checkUser();
  }, [router]);

  if (!authorized) return <p>Checking permissions...</p>;

  // Render the AddUser form
  return <AddUser onSuccess={() => router.push("/dashboard")} />;
}
