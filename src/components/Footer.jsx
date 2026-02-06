import { useState } from "react";
import PrivacyPolicy from "./legal/PrivacyPolicy";
import TermsConditions from "./legal/TermsConditions";
import Disclaimer from "./legal/Disclaimer";

const modalContent = {
  privacy: {
    title: "Privacy Policy",
    Component: PrivacyPolicy,
  },
  terms: {
    title: "Terms & Conditions",
    Component: TermsConditions,
  },
  disclaimer: {
    title: "Disclaimer",
    Component: Disclaimer,
  },
};

export default function Footer() {
  const year = new Date().getFullYear();
  const [activeModal, setActiveModal] = useState(null);
  const ActiveComponent = activeModal ? modalContent[activeModal]?.Component : null;

  return (
    <footer className="border-t border-yellow-500/20 bg-black/80 px-4 pb-12 pt-10">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">Riki Sorts 1</h3>
            <p className="mt-2 max-w-sm text-sm text-gray-400">
              Built for creators who move fast. Stay sharp, stay glowing, stay connected.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <button
              onClick={() => setActiveModal("privacy")}
              className="nav-link text-left hover:text-accent"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveModal("terms")}
              className="nav-link text-left hover:text-accent"
            >
              Terms & Conditions
            </button>
            <button
              onClick={() => setActiveModal("disclaimer")}
              className="nav-link text-left hover:text-accent"
            >
              Disclaimer
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-yellow-500/10 pt-6 text-xs text-gray-500">
          © {year} Riki Sorts 1. All rights reserved.
        </div>
      </div>

      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">
          <div className="glow-card w-full max-w-2xl rounded-2xl p-6">
            <div className="flex items-start justify-between">
              <h4 className="text-lg font-semibold text-white">
                {modalContent[activeModal]?.title}
              </h4>
              <button
                onClick={() => setActiveModal(null)}
                className="rounded-full border border-yellow-500/30 px-3 py-1 text-xs text-gray-200 hover:text-white"
              >
                Close
              </button>
            </div>
            <div className="mt-4">
              {ActiveComponent && <ActiveComponent />}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}