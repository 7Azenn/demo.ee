/**
 * PROJECTS DATA FILE
 * ------------------
 * NOTE: Entries marked `isSampleTemplate: true` are illustrative engineering
 * concept templates to demonstrate layout and structure. Replace them with
 * verified Elite Electra student projects, repository links, and photos as
 * club builds are documented.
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
  isSampleTemplate: boolean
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
    id: "sample-smart-energy-meter",
    name: "Smart Campus Energy Monitor",
    category: "Embedded & IoT",
    shortDescription:
      "Sample concept: Real-time voltage, current, and power factor telemetry node built around ESP32 and hall-effect sensing.",
    fullDescription:
      "Sample project template illustrating how an Elite Electra team can measure AC load profiles, detect power factor drops, and stream live telemetry to a lightweight campus dashboard. Replace with actual club project details and hardware photos.",
    techStack: ["ESP32", "ZMPT101B", "ACS712", "MQTT"],
    blueprintCode: "PRJ-01 // TEMPLATE",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
  {
    id: "sample-solar-mppt-controller",
    name: "Dual-Axis Solar MPPT Tracker",
    category: "Power & Renewable",
    shortDescription:
      "Sample concept: Buck-converter charge controller with Perturb & Observe MPPT and closed-loop photovoltaic sun tracking.",
    fullDescription:
      "Sample project template showcasing a renewable energy build combining DC-DC power conversion, LDR array sensing, and microcontroller-driven servo positioning. Replace with verified specifications once built by club members.",
    techStack: ["Power Electronics", "MPPT", "Arduino", "DC-DC Buck"],
    blueprintCode: "PRJ-02 // TEMPLATE",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
  {
    id: "sample-pid-rover",
    name: "PID Autonomous Line & Obstacle Rover",
    category: "Robotics & Control",
    shortDescription:
      "Sample concept: High-speed differential-drive chassis using IR array PID control and ultrasonic obstacle avoidance.",
    fullDescription:
      "Sample project template representing robotics and control systems work—tuned PID feedback loops, H-bridge motor drivers, and sensor fusion for competition tracks. Replace with actual club rover photos and competition notes.",
    techStack: ["STM32 / Arduino", "PID Control", "Motor Drivers", "Ultrasonic"],
    blueprintCode: "PRJ-03 // TEMPLATE",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
  {
    id: "sample-bms-protection-pcb",
    name: "4S Li-Ion Protection & Telemetry PCB",
    category: "Circuit & PCB",
    shortDescription:
      "Sample concept: Custom 2-layer KiCad battery management board with cell balancing, overcurrent cutoff, and thermal sensing.",
    fullDescription:
      "Sample project template for PCB design & hardware validation, covering schematic capture, trace-width sizing for high-current paths, and thermistor fault protection. Replace with verified Gerber renders and test results.",
    techStack: ["KiCad", "Analog Front-End", "MOSFET Switching", "NTC Sensing"],
    blueprintCode: "PRJ-04 // TEMPLATE",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
  {
    id: "sample-fault-detection-relay",
    name: "Microcontroller Overcurrent Relay Lab",
    category: "Power & Renewable",
    shortDescription:
      "Sample concept: Digital protection relay prototype simulating inverse-time tripping curves for laboratory distribution feeders.",
    fullDescription:
      "Sample project template bridging classical electrical protection engineering with embedded C firmware for fast fault isolation and OLED trip-curve readout. Replace with actual lab demonstration records.",
    techStack: ["Current Transformer", "Op-Amp Conditioning", "Embedded C", "OLED"],
    blueprintCode: "PRJ-05 // TEMPLATE",
    accentVariant: "cyan",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
  {
    id: "sample-predictive-motor-node",
    name: "Edge Vibration & Motor Health Sensor",
    category: "Embedded & IoT",
    shortDescription:
      "Sample concept: Compact MEMS accelerometer and temperature monitor for detecting induction motor bearing anomalies.",
    fullDescription:
      "Sample project template combining electrical machines diagnostics with lightweight FFT frequency-band classification on microcontroller hardware. Replace with verified club research outcomes.",
    techStack: ["ESP32", "MPU6050", "FFT Analysis", "Edge Diagnostics"],
    blueprintCode: "PRJ-06 // TEMPLATE",
    accentVariant: "blue",
    imageUrl: null,
    repoOrDocUrl: null,
    isSampleTemplate: true,
  },
]
