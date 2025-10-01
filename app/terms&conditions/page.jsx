import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Terms() {
  return (
    <ScrollArea className="h-[80vh] w-full max-w-3xl mx-auto px-6 py-12">
      <Card className="space-y-6">
        <CardHeader>
          <CardTitle className="text-3xl text-center">
            Terms of Service
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">
          <section>
            <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
            <p className="text-muted-foreground">
              By accessing and using this website, you agree to be bound by
              these Terms of Service. If you do not agree, please discontinue
              use of our platform.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">2. Eligibility</h2>
            <p className="text-muted-foreground">
              You must be at least 18 years old, or have parental/guardian
              consent, to use this platform and purchase digital products.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">
              3. Purchases & Payments
            </h2>
            <p className="text-muted-foreground">
              All purchases are final. Payments must be made using the methods
              available on our website. Refunds are only granted under specific
              conditions outlined in our Refund Policy.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">
              4. User Responsibilities
            </h2>
            <p className="text-muted-foreground">
              You agree not to misuse our services, attempt unauthorized access,
              or engage in fraudulent activity. Violations may result in
              suspension or termination of your account.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">
              5. Limitation of Liability
            </h2>
            <p className="text-muted-foreground">
              We are not liable for any indirect, incidental, or consequential
              damages arising from the use of our services or products.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Changes to Terms</h2>
            <p className="text-muted-foreground">
              We reserve the right to update these Terms at any time. Updates
              will be effective immediately upon posting on this page.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Contact</h2>
            <p className="text-muted-foreground">
              For questions about these Terms, please contact us via our Contact
              page.
            </p>
          </section>
        </CardContent>
      </Card>
    </ScrollArea>
  );
}
