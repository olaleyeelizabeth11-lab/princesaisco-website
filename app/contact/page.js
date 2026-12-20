import BranchCard from "@/components/BranchCard";
import ContactForm from "@/components/ContactForm";
import { site, whatsappLink } from "@/lib/site";
import { container } from "@/lib/ui";

export const metadata = {
  title: "Contact and branches",
  description: `Contact ${site.name} at the Lagos head office or the Osogbo and Ejigbo branches.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-navy-900/10 bg-tint-100 py-12 sm:py-16">
        <div className={container}>
          <h1 className="text-5xl sm:text-6xl">Contact us</h1>
          <p className="mt-4 max-w-2xl text-lg text-navy-900/75">
            Visit or call the branch nearest to you, or message us on WhatsApp. You can also send a quote request directly to a branch..
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={container}>
          <h2 className="text-4xl text-center">Our branches</h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {site.branches.map((b) => (
              <BranchCard key={b.id} branch={b} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-tint-50 py-12 sm:py-16">
        <div className={`${container} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
          <div>
            <h2 className="text-4xl">General enquiries</h2>
            <dl className="mt-6 space-y-6">
              <div>
                <dt className="font-semibold">WhatsApp</dt>
                <dd>
                  <a
                    href={whatsappLink("Hello, I would like to make an enquiry.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-tint-700  hover:text-navy-700"
                  >
                    {site.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold">Email</dt>
                <dd>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-tint-700 underline decoration-gold-100 decoration-1 underline-offset-2 hover:text-navy-700"
                  >
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div>
            <h2 className="text-4xl">Send a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
