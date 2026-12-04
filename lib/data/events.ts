/**
 * EVENTS & ACTIVITIES DATA FILE
 * -----------------------------
 * NOTE: Update event titles, confirmed dates, descriptions, images, and
 * registration URLs here. Placeholder schedule labels ("Upcoming — Date TBA")
 * are intentionally used until official RVS CET semester dates are announced.
 */

export type EventCategory =
  | "Technical Workshops"
  | "Electronics Exhibitions"
  | "Robotics Competitions"
  | "Coding & Innovation Challenges"
  | "Seminars & Expert Sessions"
  | "Club Demonstrations"

export interface ClubEvent {
  id: string
  title: string
  category: EventCategory
  dateLabel: string
  venue: string
  description: string
  imageUrl: string | null
  registrationUrl: string | null
  isSchedulePlaceholder: boolean
}

export const eventCategories: ("All" | EventCategory)[] = [
  "All",
  "Technical Workshops",
  "Electronics Exhibitions",
  "Robotics Competitions",
  "Coding & Innovation Challenges",
  "Seminars & Expert Sessions",
  "Club Demonstrations",
]

export const clubEvents: ClubEvent[] = [
  {
    id: "pcb-embedded-workshop",
    title: "PCB Design & Embedded Prototyping Workshop",
    category: "Technical Workshops",
    dateLabel: "Upcoming — Date TBA",
    venue: "EEE Innovation Lab, RVSCET Jamshedpur",
    description:
      "Hands-on training covering schematic capture, 2-layer PCB layout, soldering best practices, and microcontroller bring-up for beginner and intermediate students.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
  {
    id: "circuit-expo",
    title: "Annual EEE Hardware & Electronics Exhibition",
    category: "Electronics Exhibitions",
    dateLabel: "Upcoming — Date TBA",
    venue: "Main Academic Block, RVSCET",
    description:
      "Open showcase where student teams demonstrate working circuits, power electronics setups, IoT nodes, and renewable energy prototypes to faculty and peers.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
  {
    id: "robotics-challenge",
    title: "Autonomous Robotics & Control Arena",
    category: "Robotics Competitions",
    dateLabel: "Upcoming — Date TBA",
    venue: "RVSCET Campus Arena",
    description:
      "Competitive robotics track testing line-following precision, sensor fusion, motor control tuning, and real-time obstacle navigation.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
  {
    id: "innovation-hackathon",
    title: "Electra Build-a-Thon & Innovation Challenge",
    category: "Coding & Innovation Challenges",
    dateLabel: "Upcoming — Date TBA",
    venue: "Seminar Hall & EEE Labs, RVSCET",
    description:
      "Interdisciplinary problem-solving sprint challenging teams to combine embedded firmware, smart analytics, and electrical engineering to address campus and industrial problems.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
  {
    id: "expert-seminar",
    title: "Power Systems & Smart Grid Technical Seminar",
    category: "Seminars & Expert Sessions",
    dateLabel: "Upcoming — Date TBA",
    venue: "RVSCET Auditorium",
    description:
      "Invited talks and interactive Q&A sessions with industry engineers and faculty on modern substations, EV powertrains, and renewable grid integration.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
  {
    id: "club-demo-day",
    title: "Weekly Lab Build & Technical Demonstrations",
    category: "Club Demonstrations",
    dateLabel: "Recurring Semester Activity",
    venue: "Department of EEE, RVSCET",
    description:
      "Collaborative peer sessions for testing oscilloscopes, debugging firmware, reviewing member mini-projects, and mentoring first-year students.",
    imageUrl: null,
    registrationUrl: null,
    isSchedulePlaceholder: true,
  },
]
