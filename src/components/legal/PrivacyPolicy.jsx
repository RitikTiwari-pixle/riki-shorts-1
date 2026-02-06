export default function PrivacyPolicy() {
  return (
    <section id="privacy" className="rounded-2xl border border-yellow-500/20 bg-black/70 p-6">
      <h4 className="text-lg font-semibold text-white">Privacy Policy</h4>
      <p className="mt-3 text-sm text-gray-400">
        We respect your privacy and only collect the minimum data needed to deliver this
        experience. This includes account information (email or anonymous ID), content you
        post to the community chat, and basic analytics to improve performance.
      </p>
      <p className="mt-3 text-sm text-gray-400">
        Your data is stored securely with Firebase. You can request deletion by contacting
        the site administrator. We never sell your personal data.
      </p>
    </section>
  );
}