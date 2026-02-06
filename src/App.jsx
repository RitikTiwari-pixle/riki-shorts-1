import { useEffect, useMemo, useState } from "react";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Videos from "./components/Videos";
import Store from "./components/Store";
import Community from "./components/Community";
import AuthModal from "./components/AuthModal";
import Footer from "./components/Footer";
import { auth, db, appId } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";
import { AlertTriangle } from "lucide-react";
import { collection, doc, getDoc, limit, onSnapshot, orderBy, query, setDoc } from "firebase/firestore";

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [firebaseReady, setFirebaseReady] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const youtubeChannel = "https://www.youtube.com/@rikishorts1";
  const [firstVideoUrl, setFirstVideoUrl] = useState("");

  useEffect(() => {
    try {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user ?? null);
      });

      return () => unsubscribe();
    } catch (error) {
      setFirebaseReady(false);
    }
  }, []);

  useEffect(() => {
    const loadAdmin = async () => {
      if (!currentUser?.email) {
        setIsAdmin(false);
        return;
      }
      const adminDocRef = doc(db, `artifacts/${appId}/public/data/admins`, "allowlist");
      const snapshot = await getDoc(adminDocRef);
      if (!snapshot.exists()) {
        await setDoc(adminDocRef, { emails: ["noobritikff@gmail.com"], updatedAt: new Date() });
        setIsAdmin(currentUser.email === "noobritikff@gmail.com");
        return;
      }
      const data = snapshot.data();
      const emails = Array.isArray(data.emails) ? data.emails : [];
      setIsAdmin(emails.includes(currentUser.email));
    };

    loadAdmin();
  }, [currentUser]);

  useEffect(() => {
    const videosRef = collection(db, `artifacts/${appId}/public/data/videos`);
    const videosQuery = query(videosRef, orderBy("createdAt", "desc"), limit(1));
    const unsubscribe = onSnapshot(
      videosQuery,
      (snapshot) => {
        const latest = snapshot.docs[0]?.data();
        setFirstVideoUrl(latest?.url ?? "");
      },
      () => setFirstVideoUrl("")
    );
    return () => unsubscribe();
  }, []);

  const userLabel = useMemo(() => {
    if (!currentUser) return "Guest";
    return currentUser.isAnonymous ? "Anon Squad" : currentUser.email ?? "Signed In";
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation
        userLabel={userLabel}
        isLoggedIn={Boolean(currentUser)}
        onAuthClick={() => setIsAuthOpen(true)}
      />
      {!firebaseReady && (
        <div className="mx-auto mt-6 max-w-6xl px-4">
          <div className="flex items-start gap-3 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-sm text-yellow-100">
            <AlertTriangle size={18} className="mt-0.5 text-accent" />
            <div>
              <p className="font-semibold text-white">Firebase not configured</p>
              <p className="mt-1 text-xs text-gray-200">
                Add your Firebase web app credentials to a <code className="rounded bg-black/60 px-1">.env</code> file and
                restart the dev server. Copy from <code className="rounded bg-black/60 px-1">.env.example</code>.
              </p>
            </div>
          </div>
        </div>
      )}
      <main className="relative">
        <Hero
          onJoinClick={() => window.open(youtubeChannel, "_blank", "noopener,noreferrer")}
          onWatchClick={() =>
            window.open(firstVideoUrl || youtubeChannel, "_blank", "noopener,noreferrer")
          }
        />
        <Videos currentUser={currentUser} isAdmin={isAdmin} />
        <Store />
        <Community
          currentUser={currentUser}
          onAuthRequest={() => setIsAuthOpen(true)}
        />
      </main>
      <Footer />
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}

export default App;
