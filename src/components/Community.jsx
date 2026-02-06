import { collection, addDoc, onSnapshot, orderBy, query, serverTimestamp } from "firebase/firestore";
import { useEffect, useMemo, useState } from "react";
import { SendHorizontal } from "lucide-react";
import { appId, db } from "../firebase";

export default function Community({ currentUser, onAuthRequest }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);

  const collectionRef = useMemo(
    () => collection(db, `artifacts/${appId}/public/data/community_posts`),
    []
  );

  useEffect(() => {
    const q = query(collectionRef, orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const nextMessages = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setMessages(nextMessages);
    });

    return () => unsubscribe();
  }, [collectionRef]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!message.trim()) return;
    if (!currentUser) {
      onAuthRequest();
      return;
    }

    setIsSending(true);
    try {
      await addDoc(collectionRef, {
        username: currentUser.isAnonymous ? "Anon Squad" : currentUser.email ?? "Riki Fan",
        message: message.trim(),
        timestamp: serverTimestamp(),
      });
      setMessage("");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="community" className="px-4 pb-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/70">
              Community Chat
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">Talk with the Squad</h2>
          </div>
          {!currentUser && (
            <button
              onClick={onAuthRequest}
              className="rounded-full border border-accent px-4 py-2 text-xs font-semibold text-accent transition hover:bg-accent hover:text-black"
            >
              Sign in to post
            </button>
          )}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr,1fr]">
          <div className="glow-card flex h-full flex-col rounded-2xl p-5">
            <div className="flex-1 space-y-4 overflow-hidden">
              <div className="max-h-[340px] space-y-3 overflow-y-auto pr-2">
                {messages.length === 0 && (
                  <p className="text-sm text-gray-400">Be the first to drop some hype.</p>
                )}
                {messages.map((entry) => (
                  <div
                    key={entry.id}
                    className="rounded-xl border border-yellow-500/20 bg-black/60 p-3"
                  >
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span className="font-semibold text-accent">{entry.username}</span>
                      <span>
                        {entry.timestamp?.seconds
                          ? new Date(entry.timestamp.seconds * 1000).toLocaleTimeString()
                          : "Just now"}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-gray-200">{entry.message}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glow-card rounded-2xl p-5">
            <h3 className="text-lg font-semibold text-white">Drop Your Message</h3>
            <p className="mt-2 text-sm text-gray-400">
              {currentUser
                ? "Share tips, reactions, or a quick hello."
                : "Sign in (anon) to join the chat."}
            </p>
            <form onSubmit={handleSubmit} className="mt-4 space-y-3">
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Type your message..."
                className="min-h-[120px] w-full rounded-xl border border-yellow-500/20 bg-black/60 p-3 text-sm text-gray-100 outline-none transition focus:border-accent"
              />
              <button
                type="submit"
                disabled={isSending}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-xs font-semibold text-black transition hover:shadow-[0_0_16px_rgba(234,179,8,0.5)]"
              >
                <SendHorizontal size={14} className="icon-glow" />
                {isSending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}