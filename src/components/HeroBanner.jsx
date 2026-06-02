import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileCode, faPuzzlePiece, faBolt, faLayerGroup, faChevronDown } from "@fortawesome/free-solid-svg-icons";

const badges = [
  { icon: faFileCode,    label: "Elements & Tags"  },
  { icon: faPuzzlePiece, label: "Attributes"       },
  { icon: faLayerGroup,  label: "Semantic HTML"    },
  { icon: faBolt,        label: "Block vs Inline"  },
];

export default function HeroBanner() {
  return (
    <div style={{
      textAlign: "center",
      margin: "0 auto 2.5rem",
      padding: "2.5rem 1.5rem 2rem",
      background: "rgba(255,255,255,0.65)",
      backdropFilter: "blur(6px)",
      borderRadius: "3rem",
      boxShadow: "0 8px 24px rgba(0,0,0,0.04)",
      maxWidth: 860,
    }}>
      <h1 style={{
        fontFamily: "'Syne', sans-serif",
        fontWeight: 800,
        fontSize: "clamp(2rem,5vw,3.2rem)",
        background: "linear-gradient(135deg, #1e4b6e, #2c7da0)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        letterSpacing: "-0.02em",
        marginBottom: "0.7rem",
      }}>
        📄 HTML Fundamentals
      </h1>
      <p style={{ fontSize: "1.1rem", color: "#2c5a74", maxWidth: 640, margin: "0 auto 1.2rem" }}>
        The skeleton of every website — learn core concepts, semantic tags, attributes, and an interactive live playground
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        {badges.map(b => (
          <span key={b.label} style={{
            background: "#e9ecef",
            padding: "0.3rem 1rem",
            borderRadius: 40,
            fontSize: "0.83rem",
            fontWeight: 600,
            color: "#1e4b6e",
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.05)",
            display: "flex", alignItems: "center", gap: 6,
          }}>
            <FontAwesomeIcon icon={b.icon} style={{ color: "#2c7da0", fontSize: "0.78rem" }} />
            {b.label}
          </span>
        ))}
      </div>
    </div>
  );
}
