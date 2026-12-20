import { whatsappLink } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink("Hello, I would like to make an enquiry.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg bg-green-500 p-3.5 text-navy-950 shadow-lg shadow-navy-950/30 transition-colors hover:bg-green-400 sm:px-5"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.2A8.5 8.5 0 1 1 20.5 11.5Z" />
        <path d="M9 8.5c0 3.600 2.900 6.500 6.500 6.500l1-1.600-2.200-1.100-.9.900a4.600 4.600 0 0 1-2.100-2.100l.9-.9L11 7.500Z" />
      </svg>
      <span className="hidden text-base font-semibold sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  );
}
