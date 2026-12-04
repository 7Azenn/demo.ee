/**
 * PROJECTS DATA FILE
 * ------------------
 * Illustrative engineering concept tracks demonstrating club build domains.
 * Replace or extend entries with verified Elite Electra student projects,
 * repository links, and hardware photographs as club builds are published.
 */

export type ProjectCategory =
  | "Embedded & IoT"
  | "Power & Renewable"
  | "Robotics & Control"
  | "Circuit & PCB"

export interface ClubProject {
  id: string
  name: string
  category: ProjectCategory
  shortDescription: string
  fullDescription: string
  techStack: string[]
  blueprintCode: string
  accentVariant: "cyan" | "blue"
  imageUrl: string | null
  repoOrDocUrl: string | null
  isConceptTrack: boolean
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Embedded & IoT",
  "Power & Renewable",
  "Robotics & Control",
  "Circuit & PCB",
]

export const clubProjects: ClubProject[] = [
  {
    id: "smart-campus-energy-monitor",
    name: "Smart Campus Energy Monitor",
    category: "Embedded & IoT",
    shortDescription:
      "Real-time voltage, current, and power factor telemetry node built around ESP32 and hall-effect sensing.",
    fullDescription:
      "Concept architecture illustrating how an Elite Electra build team measures AC load profiles, detects power factor drops, and streams live telemetry to a lightweight campus dashboard.",
    techStack: ["ESP32", "ZMPT101B", "ACS712", "MQTT"],
    blueprintCode: "PRJ-01 // IOT",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
  {
    id: "dual-axis-solar-mppt",
    name: "Dual-Axis Solar MPPT Tracker",
    category: "Power & Renewable",
    shortDescription:
      "Buck-converter charge controller with Perturb & Observe MPPT and closed-loop photovoltaic sun tracking.",
    fullDescription:
      "Concept architecture combining DC-DC power conversion, LDR array sensing, and microcontroller-driven servo positioning to maximize photovoltaic energy harvesting.",
    techStack: ["Power Electronics", "MPPT", "Arduino", "DC-DC Buck"],
    blueprintCode: "PRJ-02 // POWER",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
  {
    id: "pid-autonomous-rover",
    name: "PID Autonomous Line & Obstacle Rover",
    category: "Robotics & Control",
    shortDescription:
      "High-speed differential-drive chassis using IR array PID control and ultrasonic obstacle avoidance.",
    fullDescription:
      "Concept architecture for robotics and control systems—tuned PID feedback loops, H-bridge motor drivers, and sensor fusion engineered for campus competition tracks.",
    techStack: ["STM32 / Arduino", "PID Control", "Motor Drivers", "Ultrasonic"],
    blueprintCode: "PRJ-03 // ROBOTICS",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
  {
    id: "bms-protection-pcb",
    name: "4S Li-Ion Protection & Telemetry PCB",
    category: "Circuit & PCB",
    shortDescription:
      "Custom 2-layer KiCad battery management board with cell balancing, overcurrent cutoff, and thermal sensing.",
    fullDescription:
      "Concept architecture for hardware PCB design and validation, covering schematic capture, high-current trace sizing, MOSFET switching, and thermistor fault protection.",
    techStack: ["KiCad", "Analog Front-End", "MOSFET Switching", "NTC Sensing"],
    blueprintCode: "PRJ-04 // PCB",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
  {
    id: "overcurrent-relay-lab",
    name: "Microcontroller Overcurrent Relay Lab",
    category: "Power & Renewable",
    shortDescription:
      "Digital protection relay prototype simulating inverse-time tripping curves for laboratory distribution feeders.",
    fullDescription:
      "Concept architecture bridging classical electrical protection engineering with embedded C firmware for fast fault isolation and OLED trip-curve readout.",
    techStack: ["Current Transformer", "Op-Amp Conditioning", "Embedded C", "OLED"],
    blueprintCode: "PRJ-05 // GRID",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
  {
    id: "edge-motor-health-node",
    name: "Edge Vibration & Motor Health Sensor",
    category: "Embedded & IoT",
    shortDescription:
      "Compact MEMS accelerometer and temperature monitor for detecting induction motor bearing anomalies.",
    fullDescription:
      "Concept architecture combining electrical machine diagnostics with lightweight FFT frequency-band classification on microcontroller hardware.",
    techStack: ["ESP32", "MPU6050", "FFT Analysis", "Edge Diagnostics"],
    blueprintCode: "PRJ-06 // EDGE",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isConceptTrack: true,
  },
]
