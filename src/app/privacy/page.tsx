export default function PrivacyPage() {
  return (
    <>
      <section className="bg-primary/10 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose dark:prose-invert prose-headings:font-headline prose-p:font-body lg:prose-lg">
            <p>At Total Outsource Management (“TOM”), we respect your privacy and protect your personal information.</p>

            <h2>1. Information We Collect</h2>
            <p>We may collect:</p>
            <ul>
                <li>Your name, email, and contact details when you sign up or contact us.</li>
                <li>Payment details (processed securely by our payment partners).</li>
                <li>Website usage data to improve our services.</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use your information to:</p>
            <ul>
                <li>Provide courses and coaching services.</li>
                <li>Send updates, offers, or important notices.</li>
                <li>Improve our website and learning experience.</li>
            </ul>

            <h2>3. How We Protect Your Information</h2>
            <ul>
                <li>We use secure systems to store your data.</li>
                <li>We do not sell or rent your personal information to others.</li>
            </ul>

            <h2>4. Sharing Your Information</h2>
            <ul>
                <li>We only share your information with trusted partners (e.g., payment processors) when necessary to provide our services.</li>
                <li>We may share information if required by law.</li>
            </ul>

            <h2>5. Your Rights</h2>
            <ul>
                <li>You can request to view, update, or delete your personal data at any time by contacting us.</li>
                <li>You can opt out of promotional emails anytime.</li>
            </ul>

            <h2>6. Cookies</h2>
            <p>Our website uses cookies to enhance your experience. You can disable cookies in your browser settings, but some features may not work properly.</p>

            <h2>7. Contact Us</h2>
            <p>📧 totalom.ind@gmail.com</p>
          </div>
        </div>
      </section>
    </>
  );
}
