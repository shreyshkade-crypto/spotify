import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export interface UserProfile {
  name: string;
  email: string;
  // Deterministic color so each user gets a consistent avatar color.
  avatarColor: string;
}

interface StoredAccount {
  name: string;
  email: string;
  password: string;
  avatarColor: string;
}

interface AuthContextValue {
  currentUser: UserProfile | null;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  logIn: (email: string, password: string) => Promise<void>;
  logOut: () => void;
}

const ACCOUNTS_KEY = "spotify_auth_accounts";
const SESSION_KEY = "spotify_auth_session";

const AVATAR_COLORS = [
  "#1db954",
  "#e13300",
  "#ba5d07",
  "#8d67ab",
  "#e91429",
  "#1e3264",
  "#148a08",
];

function pickAvatarColor(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function loadAccounts(): Record<string, StoredAccount> {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAccounts(accounts: Record<string, StoredAccount>) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // storage unavailable - session just won't persist
  }
}

function toProfile(account: StoredAccount): UserProfile {
  return {
    name: account.name,
    email: account.email,
    avatarColor: account.avatarColor,
  };
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const sessionEmail = localStorage.getItem(SESSION_KEY);
      if (!sessionEmail) return null;

      const accounts = loadAccounts();
      const account = accounts[sessionEmail.toLowerCase()];
      return account ? toProfile(account) : null;
    } catch {
      return null;
    }
  });

  const signUp = useCallback(
    async (name: string, email: string, password: string) => {
      const normalizedEmail = email.trim().toLowerCase();

      if (!name.trim()) throw new Error("Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
        throw new Error("Please enter a valid email address.");
      }
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters.");
      }

      const accounts = loadAccounts();

      if (accounts[normalizedEmail]) {
        throw new Error("An account with this email already exists.");
      }

      const account: StoredAccount = {
        name: name.trim(),
        email: normalizedEmail,
        password,
        avatarColor: pickAvatarColor(normalizedEmail),
      };

      accounts[normalizedEmail] = account;
      saveAccounts(accounts);
      localStorage.setItem(SESSION_KEY, normalizedEmail);
      setCurrentUser(toProfile(account));
    },
    []
  );

  const logIn = useCallback(async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const accounts = loadAccounts();
    const account = accounts[normalizedEmail];

    if (!account || account.password !== password) {
      throw new Error("Incorrect email or password.");
    }

    localStorage.setItem(SESSION_KEY, normalizedEmail);
    setCurrentUser(toProfile(account));
  }, []);

  const logOut = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setCurrentUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, signUp, logIn, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
