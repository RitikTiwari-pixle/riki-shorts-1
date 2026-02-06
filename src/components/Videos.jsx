import { PlayCircle, PlusCircle, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { appId, db } from "../firebase";

const seedVideos = [
  "https://youtube.com/shorts/lUiajcHDHQY?si=d6OJ0JWw_nGEdpbC",
  "https://youtube.com/shorts/05v_8mw_qSI?si=zPAKFza2b287uwbg",
  "https://youtube.com/shorts/vV9Ps_Goh5w?si=UgHozjutSurji_bs",
  "https://youtube.com/shorts/c0ZwI8PKPnk?si=u3fIFGm8xuvzCCfJ",
];

const extractVideoId = (url) => {
  const shortsMatch = url.match(/shorts\/(\w[-\w]+)/i);
  if (shortsMatch) return shortsMatch[1];
  const watchMatch = url.match(/[?&]v=([^&]+)/i);
  if (watchMatch) return watchMatch[1];
  return null;
};

const fallbackVideos = seedVideos.map((url, index) => ({
  id: `fallback-${index}`,
  url,
  title: "Riki Short",
}));

export default function Videos({ currentUser, isAdmin }) {
  const [videos, setVideos] = useState([]);
  const [newUrl, setNewUrl] = useState("");
  const [isSeeding, setIsSeeding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const collectionRef = useMemo(
    () => collection(db, `artifacts/${appId}/public/data/videos`),
    []
  );

  useEffect(() => {
    const q = query(collectionRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
        setVideos(data.length ? data : fallbackVideos);
      },
      () => setVideos(fallbackVideos)
    );
    return () => unsubscribe();
  }, [collectionRef]);

  const handleSeed = async () => {
    if (!isAdmin) return;
    setIsSeeding(true);
    try {
      await Promise.all(
        seedVideos.map((url) =>
          addDoc(collectionRef, {
            url,
            createdAt: serverTimestamp(),
            createdBy: currentUser?.uid ?? "system",
          })
        )
      );
    } finally {
      setIsSeeding(false);
    }
  };

  const handleAdd = async (event) => {
    event.preventDefault();
    if (!newUrl.trim()) return;
    if (!isAdmin) return;
    setIsSaving(true);
    try {
      await addDoc(collectionRef, {
        url: newUrl.trim(),
        createdAt: serverTimestamp(),
        createdBy: currentUser?.uid ?? "admin",
      });
      setNewUrl("");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (videoId) => {
    if (!isAdmin) return;
    await deleteDoc(doc(collectionRef, videoId));
  };

  return (
    <section id="videos" className="px-4 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/70">
              Trending Videos
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">Top Shorts Lighting Up</h2>
          </div>
          {isAdmin ? (
            <button
              onClick={handleSeed}
              disabled={isSeeding}
              className="rounded-full border border-yellow-500/40 px-4 py-2 text-xs font-semibold text-gray-200 transition hover:border-accent hover:text-accent"
            >
              {isSeeding ? "Seeding..." : "Seed Videos"}
            </button>
          ) : (
            <button className="rounded-full border border-yellow-500/40 px-4 py-2 text-xs font-semibold text-gray-200 transition hover:border-accent hover:text-accent">
              Explore All
            </button>
          )}
        </div>

        {isAdmin && (
          <form onSubmit={handleAdd} className="mt-6 flex flex-wrap gap-3">
            <input
              value={newUrl}
              onChange={(event) => setNewUrl(event.target.value)}
              placeholder="Paste a YouTube/Shorts link"
              className="flex-1 min-w-[240px] rounded-full border border-yellow-500/30 bg-black/60 px-4 py-2 text-xs text-gray-100 outline-none transition focus:border-accent"
            />
            <button type="submit" className="btn-primary text-xs" disabled={isSaving}>
              <PlusCircle size={14} className="icon-glow" />
              {isSaving ? "Saving..." : "Add Video"}
            </button>
          </form>
        )}

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => {
            const videoId = extractVideoId(video.url ?? "");
            const thumbnail = videoId
              ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
              : "";

            return (
              <div
                key={video.id ?? video.url}
                className="glow-card group flex flex-col justify-between rounded-2xl p-4 transition hover:-translate-y-1"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-gradient-to-br from-yellow-500/30 via-black to-black">
                  {thumbnail ? (
                    <img
                      src={thumbnail}
                      alt="Video thumbnail"
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-accent">
                      <PlayCircle size={32} className="icon-glow" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-2 left-2 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold text-gray-200"
                  >
                    Watch on YouTube
                  </a>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-gray-100 group-hover:text-accent">
                    {video.title ?? "Riki Short"}
                  </h3>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(video.id)}
                      className="rounded-full border border-yellow-500/30 p-2 text-xs text-gray-200 transition hover:text-accent"
                    >
                      <Trash2 size={14} className="icon-glow" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}