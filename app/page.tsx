
"use client"
import Image from "next/image";
import Login from "./login"
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { app } from "./config"
import { useRouter } from "next/navigation";
import { use, useEffect } from "react";
export default function Home() {
  const router = useRouter();
  const auth = getAuth(app);
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push("./dashboard")
      }
    })
  }, [auth, router])

  return (
    <>
      {/* <Login /> */}
      <h1> Fire base OTP Sign - in </h1>
       <Login/>


    </>
  );
}
