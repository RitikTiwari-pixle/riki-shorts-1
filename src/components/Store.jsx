import { Star, ShoppingBag } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: "creator-kit",
    title: "Creator Glow-Up Kit",
    rating: 4.9,
    price: "$29",
  },
  {
    id: "shorts-masterclass",
    title: "Shorts Masterclass",
    rating: 4.8,
    price: "$49",
  },
  {
    id: "viral-blueprint",
    title: "Viral Blueprint",
    rating: 5.0,
    price: "$59",
  },
];

export default function Store() {
  const [status, setStatus] = useState({});

  const handlePurchase = (productId) => {
    setStatus((prev) => ({ ...prev, [productId]: "loading" }));
    setTimeout(() => {
      setStatus((prev) => ({ ...prev, [productId]: "owned" }));
    }, 1200);
  };

  return (
    <section id="purses" className="px-4 pb-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent/70">
              Digital Purses
            </p>
            <h2 className="mt-2 text-3xl font-bold text-white">Fuel Your Creator Stack</h2>
          </div>
          <button className="rounded-full border border-yellow-500/40 px-4 py-2 text-xs font-semibold text-gray-200 transition hover:border-accent hover:text-accent">
            View Store
          </button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {products.map((product) => {
            const state = status[product.id];
            return (
              <div key={product.id} className="glow-card rounded-2xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-400">Course</p>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {product.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1 text-accent">
                    <Star size={16} fill="currentColor" className="icon-glow" />
                    <span className="text-xs font-semibold text-gray-200">
                      {product.rating}
                    </span>
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-bold text-accent">{product.price}</span>
                  <button
                    onClick={() => handlePurchase(product.id)}
                    disabled={state === "loading" || state === "owned"}
                    className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      state === "owned"
                        ? "bg-accent text-black"
                        : "border border-accent text-accent hover:bg-accent hover:text-black"
                    }`}
                  >
                    <ShoppingBag size={14} className="icon-glow" />
                    {state === "loading"
                      ? "Processing..."
                      : state === "owned"
                        ? "Owned"
                        : "Buy Now"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}