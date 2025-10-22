"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { loadUser } from "@/lib/axiosApi/user";
import Login from "./login/Login";

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const verifyUser = async () => {
      const verifiedUser = await loadUser();
      if (verifiedUser) {
        setUser(verifiedUser);
        router.push("/dashboard");
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    verifyUser();
  }, [router]);

  if (loading) return <div>Loading...</div>;

  return user ? null : <Login />;
}
