/**
 * TEAM DATA FILE
 * --------------
 * Add, remove, or update Elite Electra team members here.
 * Update `name`, `photoUrl`, and `linkedinUrl` when office-bearers are finalized.
 */

export interface TeamMember {
  id: string
  name: string
  designation: string
  departmentYear: string
  focusDomain: string
  photoUrl: string | null
  linkedinUrl: string | null
}

export const teamMembers: TeamMember[] = [
  {
    id: "faculty-advisor",
    name: "Faculty Coordinator",
    designation: "Faculty Advisor",
    departmentYear: "Dept. of Electrical & Electronics Engineering",
    focusDomain: "Mentorship & Academic Guidance",
    photoUrl: null,
    linkedinUrl: null,
  },
  {
    id: "club-president",
    name: "Club President",
    designation: "President, Elite Electra",
    departmentYear: "B.Tech EEE — Final Year",
    focusDomain: "Power Systems & Club Strategy",
    photoUrl: null,
    linkedinUrl: null,
  },
  {
    id: "vice-president",
    name: "Vice President",
    designation: "Vice President",
    departmentYear: "B.Tech EEE — Pre-Final Year",
    focusDomain: "Operations & Technical Events",
    photoUrl: null,
    linkedinUrl: null,
  },
  {
    id: "robotics-embedded-lead",
    name: "Robotics & IoT Lead",
    designation: "Robotics & Embedded Lead",
    departmentYear: "B.Tech EEE — 3rd Year",
    focusDomain: "ESP32, Control Systems & Robotics",
    photoUrl: null,
    linkedinUrl: null,
  },
  {
    id: "circuit-pcb-lead",
    name: "Circuit Design Lead",
    designation: "Hardware & PCB Lead",
    departmentYear: "B.Tech EEE — 3rd Year",
    focusDomain: "Analog Electronics & KiCad PCB",
    photoUrl: null,
    linkedinUrl: null,
  },
  {
    id: "renewable-ai-lead",
    name: "Innovation & Outreach Lead",
    designation: "Energy & Smart Tech Lead",
    departmentYear: "B.Tech EEE — 2nd Year",
    focusDomain: "Renewable Energy & Smart Systems",
    photoUrl: null,
    linkedinUrl: null,
  },
]
