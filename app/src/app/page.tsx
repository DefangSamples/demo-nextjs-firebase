"use client";

import { firebaseApp } from "@/modules/firebase/firebase";
import { getAuth } from "firebase/auth";


export default function Home() {
  return (
    <div>
      <button onClick={() => {
        // get firebase auth
        const auth = getAuth(firebaseApp);
        auth.authStateReady().then(() => {
          console.log("@@@ auth", auth);
        });
      }}>Connect to Firebase</button>
    </div>
  );
}
