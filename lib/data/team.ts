/**
 * TEAM DATA FILE
 * --------------
 * Add, remove, or update Elite Electra team members here.
 * Replace placeholder names, photos (`photoUrl`), and `linkedinUrl` values
 * with confirmed office-bearer details.
 */

export interface TeamMember {
  id: string
  name: string
  designation: string
  departmentYear: string
  focusDomain: string
  photoUrl: string | null
  linkedinUrl: string | null
  isPlaceholder: boolean
}

export const teamMembers: TeamMember[] = [
  {
    id: "faculty-advisor",
    name: "Faculty Coordinator (Placeholder)",
    designation: "Faculty Advisor",
    departmentYear: "Dept. of Electrical & Electronics Engineering",
    focusDomain: "Mentorship & Academic Guidance",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: "club-president",
    name: "Club President (Placeholder)",
    designation: "President, Elite Electra",
    departmentYear: "B.Tech EEE — Final Year",
    focusDomain: "Power Systems & Club Strategy",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: "vice-president",
    name: "Vice President (Placeholder)",
    designation: "Vice President",
    departmentYear: "B.Tech EEE — Pre-Final Year",
    focusDomain: "Operations & Technical Events",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: "robotics-embedded-lead",
    name: "Robotics & Embedded Lead (Placeholder)",
    designation: "Robotics & IoT Lead",
    departmentYear: "B.Tech EEE — 3rd Year",
    focusDomain: "ESP32, Control Systems & Robotics",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: "circuit-pcb-lead",
    name: "Hardware & PCB Lead (Placeholder)",
    designation: "Circuit Design Lead",
    departmentYear: "B.Tech EEE — 3rd Year",
    focusDomain: "Analog Electronics & KiCad PCB",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
  {
    id: "renewable-ai-lead",
    name: "Energy & Smart Tech Lead (Placeholder)",
    designation: "Innovation & Outreach Lead",
    departmentYear: "B.Tech EEE — 2nd Year",
    focusDomain: "Renewable Energy & Smart Systems",
    photoUrl: null,
    linkedinUrl: null,
    isPlaceholder: true,
  },
]
