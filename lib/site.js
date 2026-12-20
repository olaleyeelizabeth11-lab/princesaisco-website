// Company details used across the site.
// Change phone numbers, addresses and WhatsApp numbers here and the whole site updates.

export const site = {
  name: "Princesaisco Global Service Limited",
  short: "Princesaisco",
  description:
    "Seamless steel pipes and fittings, air release valves, flange butterfly valves and Viking Johnson couplings for industrial, building and plumbing projects.",

  // General WhatsApp number (international format, digits only).
  whatsapp: "2348033786437",
  whatsappDisplay: "+234 803 378 6437",
  email: "saisconig2@yahoo.com",

  // Logo file in /public. Size is width x height in pixels.
  logo: "/logo.png",
  logoSize: [700, 236],

  // Phone numbers are written without the +234. The "whatsapp" number on each
  // branch is where quote requests for that branch are sent.
  branches: [
    {
      id: "lagos",
      name: "Lagos head office",
      area: "Amuwo-Odofin, Lagos",
      address:
        "Army Barracks Signal Headquarters, Business District, Amuwo-Odofin Industrial Area, Mile 3, Suru Alaba bus stop, Lagos State, Nigeria.",
      phones: ["792223699", "8033786437", "8072354147", "7033054964"],
      whatsapp: "2348033786437",
    },
    {
      id: "osogbo",
      name: "Osogbo branch",
      area: "Ofatedo junction, Osogbo",
      address:
        "Beside Henze Garden Hotel, Ofatedo Junction, along Iwo-Ibadan Road, Osogbo, Osun State, Nigeria.",
      phones: ["8067728882", "81554223171"],
      whatsapp: "2348067728882",
    },
    {
      id: "ejigbo",
      name: "Ejigbo branch",
      area: "Idi-Ape, Ejigbo",
      address:
        "Opposite Pillar Filling Station, Idi-Ape Baptist Church, Ejigbo, Osun State, Nigeria.",
      phones: ["8074322654", "8054890963"],
      whatsapp: "2348074322654",
    },
  ],
};

export function getBranch(id) {
  return site.branches.find((b) => b.id === id);
}

// Nigerian mobile numbers have 10 digits after +234. Numbers of any other
// length are shown as written but are not turned into tap-to-call links.
export function phoneInfo(digits) {
  if (digits.length === 10) {
    return {
      display: `+234 ${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6)}`,
      href: `tel:+234${digits}`,
    };
  }
  return { display: `+234 ${digits}`, href: null };
}

export function whatsappLink(text, number = site.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
