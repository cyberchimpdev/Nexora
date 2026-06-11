import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getMe,
  googleLogin,
  loginUser,
  registerUser,
} from "../services/authService";

const AuthContextInstance = createContext({
  user: null,
  loading: false,
  booting: true,
  isAuthenticated: false,
  login: async () => {},
  register: async () => {},
  loginWithGoogle: async () => {},
  logout: () => {},
});

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("nexora_user");
    return stored ? JSON.parse(stored) : null;
  });

  const [loading, setLoading] = useState(false);
  const [booting, setBooting] = useState(true);

  const saveSession = useCallback((data) => {
    localStorage.setItem("nexora_access", data.access);
    localStorage.setItem("nexora_refresh", data.refresh);
    localStorage.setItem("nexora_user", JSON.stringify(data.user));
    setUser(data.user);
  }, []);

  const login = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        const data = await loginUser(payload);
        saveSession(data);
        return data.user;
      } finally {
        setLoading(false);
      }
    },
    [saveSession],
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        const data = await registerUser(payload);
        saveSession(data);
        return data.user;
      } finally {
        setLoading(false);
      }
    },
    [saveSession],
  );

  const loginWithGoogle = useCallback(
    async (credential) => {
      setLoading(true);
      try {
        const data = await googleLogin(credential);
        saveSession(data);
        return data.user;
      } finally {
        setLoading(false);
      }
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    localStorage.removeItem("nexora_access");
    localStorage.removeItem("nexora_refresh");
    localStorage.removeItem("nexora_user");
    setUser(null);
  }, []);

  useEffect(() => {
    async function bootstrap() {
      const token = localStorage.getItem("nexora_access");

      if (!token) {
        setBooting(false);
        return;
      }

      try {
        const data = await getMe();
        localStorage.setItem("nexora_user", JSON.stringify(data));
        setUser(data);
      } catch {
        logout();
      } finally {
        setBooting(false);
      }
    }

    bootstrap();
  }, [logout]);

  const value = useMemo(
    () => ({
      user,
      loading,
      booting,
      isAuthenticated: Boolean(user),
      login,
      register,
      loginWithGoogle,
      logout,
    }),
    [user, loading, booting, login, register, loginWithGoogle, logout],
  );

  return (
    <AuthContextInstance.Provider value={value}>
      {children}
    </AuthContextInstance.Provider>
  );
}

export { AuthContextInstance };
