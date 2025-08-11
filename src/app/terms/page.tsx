export default function TermsPage() {
  return (
    <>
      <section className="bg-primary/10 py-20 text-center">
        <div className="container mx-auto px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Terms and Conditions
          </h1>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose dark:prose-invert prose-headings:font-headline prose-p:font-body lg:prose-lg">
            <p>Welcome to Total Outsource Management (“TOM”). By using our website and services, you agree to follow these Terms and Conditions. Please read them carefully.</p>

            <h2>1. Who We Are</h2>
            <p>Total Outsource Management provides education, coaching, and courses to help learners grow their skills. Our headquarters is in Thanjavur, India.</p>

            <h2>2. Eligibility</h2>
            <p>You must be 18 years or older to use our website or purchase our courses.</p>
            <p>By using our services, you confirm that you meet this age requirement.</p>

            <h2>3. Using Our Website</h2>
            <p>You agree to use TOM only for lawful purposes.</p>
            <ul>
                <li>Do not copy, modify, or distribute our content without permission.</li>
                <li>Any misuse of the website may lead to account suspension.</li>
            </ul>

            <h2>4. Payments & Refunds</h2>
            <ul>
                <li>All prices are shown before checkout.</li>
                <li>Payment must be completed before accessing a paid course.</li>
                <li>Refunds, if applicable, are processed according to our Refund Policy (available on request or in the refund section of the site).</li>
            </ul>

            <h2>5. Intellectual Property</h2>
            <ul>
                <li>All text, videos, graphics, and course materials belong to Total Outsource Management.</li>
                <li>You may not reuse or resell our materials without written permission.</li>
            </ul>
            
            <h2>6. Limitation of Liability</h2>
            <ul>
                <li>We strive for accuracy, but we cannot guarantee that all information is error-free.</li>
                <li>We are not responsible for any loss or damage caused by reliance on our materials.</li>
            </ul>

            <h2>7. Changes to Terms</h2>
            <ul>
                <li>We may update these Terms from time to time.</li>
                <li>Continued use of the site means you accept the updated Terms.</li>
            </ul>

            <h2>8. Contact Us</h2>
            <p>If you have questions about these Terms, contact us at: 📧 totalom.ind@gmail.com</p>
          </div>
        </div>
      </section>
    </>
  );
}
