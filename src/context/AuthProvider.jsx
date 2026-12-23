import { useEffect, useState } from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from "firebase/auth";

import { doc, getDoc, setDoc } from "firebase/firestore";

import { auth, db } from "../firebase.js";
import { AuthContext } from "./auth-context.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setRole(null);
      setLoading(true);

      if (!firebaseUser) {
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", firebaseUser.uid);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
          // Create a default customer profile if missing
          await setDoc(userRef, {
            email: firebaseUser.email || "",
            displayName: firebaseUser.displayName || "",
            role: "user",
          });

          setRole("user");
          console.log("New customer profile created.");
        } else {
          const userRole = userSnap.data().role;

          if (["user", "vendor", "admin"].includes(userRole)) {
            setRole(userRole);
            console.log("Current user role:", userRole);
          } else {
            console.error("Invalid user role.");
          }
        }
      } catch (error) {
        console.error("Failed to load or create user profile:", error);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    await updateProfile(credential.user, {
      displayName: name,
    });

    const userRef = doc(db, "users", credential.user.uid);

    await setDoc(userRef, {
      email,
      displayName: name,
      role: "user",
    });

    setUser(credential.user);
    setRole("user");
  }

  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider());
  }

  function logout() {
    setRole(null);
    setUser(null);
    return signOut(auth);
  }

  const value = {
    user,
    role,
    loading,
    register,
    login,
    loginWithGoogle,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
