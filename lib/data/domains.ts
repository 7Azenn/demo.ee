export type DomainIconKey =
  | "electrical"
  | "circuit"
  | "robotics"
  | "embedded"
  | "renewable"
  | "ai"

export interface TechnicalDomain {
  id: string
  code: string
  title: string
  description: string
  focusAreas: string[]
  icon: DomainIconKey
}

export const technicalDomains: TechnicalDomain[] = [
  {
    id: "electrical-systems",
    code: "DOM-01",
    title: "Electrical Systems",
    description:
      "Power systems, electrical machines, power electronics, and energy technologies.",
    focusAreas: ["Power Electronics", "Machines & Drives", "Grid Protection"],
    icon: "electrical",
  },
  {
    id: "electronics-circuit-design",
    code: "DOM-02",
    title: "Electronics & Circuit Design",
    description:
      "Analog electronics, digital electronics, PCB design, and circuit development.",
    focusAreas: ["Analog & Digital", "KiCad / PCB Layout", "Signal Conditioning"],
    icon: "circuit",
  },
  {
    id: "robotics-automation",
    code: "DOM-03",
    title: "Robotics & Automation",
    description:
      "Robotics, automation, control systems, and intelligent machines.",
    focusAreas: ["Control Loops", "Actuators & Kinematics", "Autonomous Motion"],
    icon: "robotics",
  },
  {
    id: "embedded-systems-iot",
    code: "DOM-04",
    title: "Embedded Systems & IoT",
    description:
      "ESP32, Arduino, microcontrollers, sensors, and connected devices.",
    focusAreas: ["ESP32 & Arduino", "Sensor Interfacing", "Telemetry & MQTT"],
    icon: "embedded",
  },
  {
    id: "renewable-energy",
    code: "DOM-05",
    title: "Renewable Energy",
    description:
      "Solar energy, sustainable power solutions, and energy management.",
    focusAreas: ["Solar PV & MPPT", "Battery Management", "Energy Auditing"],
    icon: "renewable",
  },
  {
    id: "ai-smart-technologies",
    code: "DOM-06",
    title: "AI & Smart Technologies",
    description:
      "Intelligent systems, smart automation, and technology-driven applications.",
    focusAreas: ["Edge Intelligence", "Predictive Diagnostics", "Smart Interfaces"],
    icon: "ai",
  },
]
