// Main site navigation, shared by the Navbar and Footer.
export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Notices", to: "/notices" },
  { label: "Events", to: "/events" },
  { label: "Programs", to: "/programs" },
  { label: "Courses", to: "/courses" },
  { label: "Contact", to: "/contact" },
];

// Badge colour for each notice category (see components/Badge.jsx variants).
export const noticeCategoryVariant = {
  "Internship Notice": "sky",
  "Event Announcement": "violet",
  "Training & Workshop": "brand",
  "Recruitment Notice": "amber",
  "General Announcement": "neutral",
};

// Badge colour for each notice status.
export const noticeStatusVariant = {
  Published: "brand",
  Updated: "sky",
  Closed: "rose",
};
