/**
 * All site-wide wording and facts live here so they can be confirmed and
 * changed in one place. Anything marked `confirmed: false` (or listed in
 * CONTENT_TODO.md) is a placeholder waiting for the board's sign-off.
 */

export const site = {
  // Official spelling still to be confirmed (Vriksha Mithra / Vrikshamitra).
  name: "Vriksha Mithra",
  nameConfirmed: false,
  tagline: "Friends of the trees",
  shortMission:
    "We plant and care for trees with local communities, and help people learn why every tree matters.",
  // Contact details are placeholders until supplied.
  email: "",
  phone: "",
  address: "",
  // Registration details (12A, 80G, FCRA, CSR-1) are not shown until confirmed.
  registration: "",
};

export type NavItem = { label: string; to: string; description?: string };
export type NavGroup = { label: string; items: NavItem[] };

export const navGroups: NavGroup[] = [
  {
    label: "About",
    items: [
      { label: "Our story and goals", to: "/about", description: "Why we started and where we are going" },
      { label: "Board and team", to: "/team", description: "The people who guide our work" },
    ],
  },
  {
    label: "Our work",
    items: [
      { label: "All programs", to: "/programs", description: "Every program in one place" },
      { label: "Urban forestry", to: "/programs/urban-forestry" },
      { label: "Community engagement", to: "/programs/community-engagement" },
      { label: "Biodiversity conservation", to: "/programs/biodiversity-conservation" },
    ],
  },
];

export const navLinks: NavItem[] = [
  { label: "Gallery", to: "/gallery" },
  { label: "Get involved", to: "/get-involved" },
  { label: "Contact", to: "/contact" },
];

export type Program = {
  slug: string;
  title: string;
  summary: string;
  body: string[];
  activities: string[];
  icon: "trees" | "users" | "sprout";
};

// Program names come from the original prototype. Descriptions are a first
// draft for the board to edit; they make no claims about numbers or places.
export const programs: Program[] = [
  {
    slug: "urban-forestry",
    title: "Urban forestry",
    summary: "Planting and caring for trees in towns and cities, where shade and clean air are needed most.",
    body: [
      "Streets, schools and public spaces in growing towns often have too few trees. This program plants native and climate-suited species where they will do the most good, and stays with them after planting day.",
      "We work with local residents and institutions so that every sapling has someone looking after it through its first years.",
    ],
    activities: [
      "Choosing sites with residents and local bodies",
      "Planting native and climate-suited species",
      "Watering and care through the first years",
      "Recording each planting with photos",
    ],
    icon: "trees",
  },
  {
    slug: "community-engagement",
    title: "Community engagement",
    summary: "Workshops and planting days that help people of every age care for the green spaces around them.",
    body: [
      "Trees last when the people around them care about them. This program brings families, students and neighbours together to plant, learn and take ownership of their local green spaces.",
      "Sessions are hands-on and practical, from how to plant a sapling well to how to keep it alive through a dry summer.",
    ],
    activities: [
      "Planting days open to everyone",
      "School and college sessions",
      "Workshops on tree care and water saving",
      "Volunteer groups that look after planted sites",
    ],
    icon: "users",
  },
  {
    slug: "biodiversity-conservation",
    title: "Biodiversity conservation",
    summary: "Protecting the local plants, birds and insects that depend on healthy, varied tree cover.",
    body: [
      "A row of one species is not a forest. This program favours a mix of native trees that feed and shelter birds, pollinators and other wildlife.",
      "We aim to restore patches of land so that they become living habitats rather than plantations.",
    ],
    activities: [
      "Planting mixed native species",
      "Protecting existing old trees",
      "Creating habitat for birds and pollinators",
      "Learning from local knowledge of native plants",
    ],
    icon: "sprout",
  },
];

// Goals are a first draft based on the plan; the board should confirm them.
export const goals = [
  { title: "Grow tree cover", text: "Plant native trees where communities need them, and keep them alive." },
  { title: "Build local care", text: "Help residents, students and volunteers take ownership of green spaces." },
  { title: "Protect biodiversity", text: "Favour mixed native species that support birds, insects and soil." },
  { title: "Be open about our work", text: "Show who runs the organisation, what was done, and where support goes." },
];

// Impact figures stay empty until they can be verified.
export const impactStats: { value: string; label: string }[] = [
  { value: "", label: "Trees planted" },
  { value: "", label: "Communities reached" },
  { value: "", label: "Volunteers" },
  { value: "", label: "Planting sites" },
];
