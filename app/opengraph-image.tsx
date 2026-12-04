import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt =
  "ELITE ELECTRA — Electrical & Electronics Engineering Club at RVSCET Jamshedpur"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080D18",
          backgroundImage:
            "radial-gradient(circle at 82% 22%, rgba(0, 212, 255, 0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(54, 120, 255, 0.2), transparent 50%)",
          padding: "64px",
          color: "#F4F7FC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "14px",
                border: "2px solid rgba(0, 212, 255, 0.55)",
                backgroundColor: "#101827",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#00D4FF",
                fontSize: "24px",
                fontWeight: 700,
              }}
            >
              EE
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontSize: "26px",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  color: "#F4F7FC",
                }}
              >
                ELITE ELECTRA
              </span>
              <span
                style={{
                  fontSize: "14px",
                  letterSpacing: "3px",
                  color: "#00D4FF",
                  textTransform: "uppercase",
                }}
              >
                EEE Club • RVSCET Jamshedpur
              </span>
            </div>
          </div>

          <div
            style={{
              borderRadius: "999px",
              border: "1px solid rgba(0, 212, 255, 0.35)",
              backgroundColor: "#101827",
              padding: "10px 22px",
              fontSize: "15px",
              fontWeight: 600,
              color: "#00D4FF",
              letterSpacing: "2px",
            }}
          >
            DEPT. OF EEE
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-1px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>ENGINEERING</span>
            <span style={{ color: "#00D4FF" }}>WHAT&apos;S NEXT.</span>
          </div>

          <p
            style={{
              fontSize: "26px",
              lineHeight: 1.4,
              color: "#9AA9BC",
              maxWidth: "860px",
              margin: 0,
            }}
          >
            Empowering Ideas, Energising Innovations — Embedded Systems, Robotics,
            Circuit Design, Power Electronics &amp; Renewable Energy.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#9AA9BC",
          }}
        >
          <span>RVS College of Engineering &amp; Technology</span>
          <span style={{ color: "#00D4FF", fontWeight: 600 }}>
            Jamshedpur, Jharkhand, India
          </span>
        </div>
      </div>
    ),
    { ...size },
  )
}
