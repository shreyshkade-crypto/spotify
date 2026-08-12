import { useState, type FormEvent, type MouseEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ThreeBackground from "../components/landing/ThreeBackground";
import { useAuth } from "../context/AuthContext";
import { triggerRipple } from "../utils/ripple";

type Mode = "login" | "signup";

interface LocationState {
  from?: { pathname: string };
}

function Login() {
  const { currentUser, logIn, signUp } = useAuth();
  const location = useLocation();

  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Already logged in - bounce straight to wherever they were headed (or Home).
  if (currentUser) {
    const state = location.state as LocationState | null;
    const redirectTo = state?.from?.pathname || "/";
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      if (mode === "signup") {
        await signUp(name, email, password);
      } else {
        await logIn(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="agency-landing relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-4">
      <ThreeBackground />

      {/* Vignette so the form stays readable over the 3D scene */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.85) 75%)",
        }}
      />

      <motion.div
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="liquid-glass-strong relative z-10 w-full max-w-md rounded-[1.5rem] p-8"
      >
        <div className="flex items-center gap-3 mb-8">
          <div className="liquid-glass h-11 w-11 rounded-full flex items-center justify-center">
            <span className="font-heading italic text-xl">s</span>
          </div>
          <span className="font-heading italic text-2xl">Spotify</span>
        </div>

        <h1 className="font-heading italic text-4xl tracking-[-1px] mb-2">
          {mode === "login" ? "Welcome back" : "Create your account"}
        </h1>
        <p className="text-sm text-white/70 font-body mb-8">
          {mode === "login"
            ? "Log in to keep listening."
            : "Sign up with your email to get started."}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {mode === "signup" && (
              <motion.div
                key="name-field"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                style={{ overflow: "hidden" }}
              >
                <label className="block text-xs font-semibold text-white/70 font-body mb-1.5 uppercase tracking-wide">
                  Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  required={mode === "signup"}
                  className="w-full rounded-lg bg-white/10 border border-white/15 px-4 py-3 text-sm text-white font-body outline-none focus:border-white/40 transition-colors"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div>
            <label className="block text-xs font-semibold text-white/70 font-body mb-1.5 uppercase tracking-wide">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
              className="w-full rounded-lg bg-white/10 border border-white/15 px-4 py-3 text-sm text-white font-body outline-none focus:border-white/40 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 font-body mb-1.5 uppercase tracking-wide">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              minLength={6}
              className="w-full rounded-lg bg-white/10 border border-white/15 px-4 py-3 text-sm text-white font-body outline-none focus:border-white/40 transition-colors"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400 font-body">{error}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            onClick={(e: MouseEvent<HTMLButtonElement>) => triggerRipple(e)}
            className="ripple-container mt-2 bg-[#1db954] hover:bg-[#1ed760] disabled:opacity-60 text-black font-semibold font-body rounded-full py-3 text-sm transition-colors"
          >
            {isSubmitting
              ? "Please wait…"
              : mode === "login"
              ? "Log In"
              : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-white/60 font-body mt-6">
          {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "signup" : "login");
              setError("");
            }}
            className="text-white font-semibold underline underline-offset-2"
          >
            {mode === "login" ? "Sign up" : "Log in"}
          </button>
        </p>

        <p className="text-center text-[11px] text-white/40 font-body mt-4 leading-relaxed">
          Demo login only — accounts are stored in this browser and aren't a
          real, secure authentication system.
        </p>
      </motion.div>
    </div>
  );
}

export default Login;
