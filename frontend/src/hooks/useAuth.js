import { useContext } from "react";
import { AuthContextInstance } from "../context/AuthContext";

export default function useAuth() {
  const context = useContext(AuthContextInstance);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}
