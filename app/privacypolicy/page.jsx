import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function PrivacyPolicy() {
  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-12">
      <Card className="space-y-6">
        <CardHeader>
          <CardTitle className="text-3xl text-center">Privacy Policy</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2">
              1. Collecting Information
            </h2>
            <p className="text-muted-foreground">
              We do collect personal information such as your name, email
              address, and payment details when you interact with our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">
              2. Sharing of Information
            </h2>
            <p className="text-muted-foreground">
              We do not sell your personal information. We may share it with
              trusted third-party service providers who help us operate our
              business, or when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">3. Data Security</h2>
            <p className="text-muted-foreground">
              We implement reasonable technical and organizational measures to
              protect your information. However, no method of transmission or
              storage is completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Your Rights</h2>
            <p className="text-muted-foreground">
              You have the right to access, update, or delete your personal
              information. To exercise these rights, please contact us through
              our Contact page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">
              5. Changes to This Policy
            </h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. Updates will
              be effective upon posting on this page. We encourage you to review
              it regularly.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Contact Us</h2>
            <p className="text-muted-foreground">
              If you have any questions about this Privacy Policy, please
              contact us through our Contact page.
            </p>
          </section>
        </CardContent>
      </Card>
    </div>
  );
}
