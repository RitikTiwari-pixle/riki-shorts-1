import { X } from "lucide-react";
import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInAnonymously,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../firebase";

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const resetState = () => {
    setEmail("");
    setPassword("");
    setError("");
    setIsLoading(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  const handleEmailAuth = async (event) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      handleClose();
    } catch (err) {
      const code = err?.code ?? "";
      if (code === "auth/operation-not-allowed") {
        setError("Email/Password sign-in is disabled. Enable it in Firebase Console.");
      } else if (code === "auth/wrong-password" || code === "auth/user-not-found") {
        setError("Incorrect email or password. Try again.");
      } else {
        setError("Unable to authenticate. Try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnonymous = async () => {
    setError("");
    setIsLoading(true);
    try {
      await signInAnonymously(auth);
      handleClose();
    } catch (err) {
      setError(err.message ?? "Anonymous sign-in failed.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
      <div className="glow-card w-full max-w-md rounded-2xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">
              {isLogin ? "Welcome Back" : "Create Account"}
            </h3>
            <p className="mt-2 text-sm text-gray-300">
              {isLogin
                ? "Sign in to unlock the community chat."
                : "Join the squad with an email + password."}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full border border-yellow-500/30 p-2 text-gray-300 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleEmailAuth} className="mt-6 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-xl border border-yellow-500/20 bg-black/60 px-4 py-3 text-sm text-gray-100 outline-none transition focus:border-accent"
              placeholder="you@riki.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-gray-400">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-xl border border-yellow-500/20 bg-black/60 px-4 py-3 text-sm text-gray-100 outline-none transition focus:border-accent"
              placeholder="••••••••"
            />
          </div>
          {error && <p className="text-xs text-red-300">{error}</p>}
          <button type="submit" className="btn-primary w-full" disabled={isLoading}>
            {isLoading ? "Authenticating..." : isLogin ? "Sign In" : "Create Account"}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs text-gray-400">
          <button
            onClick={() => setIsLogin((prev) => !prev)}
            className="text-accent transition hover:text-yellow-200"
          >
            {isLogin ? "Need an account? Sign up" : "Have an account? Sign in"}
          </button>
          <button
            onClick={handleAnonymous}
            className="text-gray-300 transition hover:text-white"
            disabled={isLoading}
          >
            Continue Anonymously
          </button>
        </div>
      </div>
    </div>
  );
}