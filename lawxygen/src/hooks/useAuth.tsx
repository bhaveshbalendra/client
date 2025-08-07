import { createContext, useContext, useState } from "react";

type User = {
  id: string;
  email: string;
  name?: string;
};

type Session = {
  user: User;
  access_token: string;
};

type AuthContextType = {
  session: Session | null;
  user: User | null;
  signOut: () => Promise<void>;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (email: string, password: string) => Promise<{ error?: string }>;
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  signOut: async () => {},
  loading: false,
  signIn: async () => ({ error: "Not implemented" }),
  signUp: async () => ({ error: "Not implemented" }),
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock authentication - replace with your actual auth system
      const mockUser: User = {
        id: "mock-user-id",
        email,
        name: email.split("@")[0],
      };

      const mockSession: Session = {
        user: mockUser,
        access_token: "mock-access-token",
      };

      setSession(mockSession);
      setUser(mockUser);
      return {};
    } catch (error) {
      return { error: "Authentication failed" };
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    try {
      // Mock registration - replace with your actual auth system
      const mockUser: User = {
        id: "mock-user-id",
        email,
        name: email.split("@")[0],
      };

      const mockSession: Session = {
        user: mockUser,
        access_token: "mock-access-token",
      };

      setSession(mockSession);
      setUser(mockUser);
      return {};
    } catch (error) {
      return { error: "Registration failed" };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setSession(null);
    setUser(null);
  };

  const value = {
    session,
    user,
    signOut,
    loading,
    signIn,
    signUp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
