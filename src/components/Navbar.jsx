import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCode, faBook, faTags, faTerminal } from "@fortawesome/free-solid-svg-icons";

export default function Navbar({ currentPage, setCurrentPage }) {
  const links = [
    { id: "fundamentals", label: "HTML Fundamentals", icon: faCode },
    { id: "tags",         label: "All HTML5 Tags",    icon: faTags },
    { id: "playground",  label: "Playground",         icon: faTerminal },
  ];

  return (
    <nav style={{
      background: "rgba(255,255,255,0.85)",
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid rgba(44,123,160,0.15)",
      boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 56 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <FontAwesomeIcon icon={faBook} style={{ color: "#2c7da0", fontSize: "1.1rem" }} />
          <span style={{ fontWeight: 800, fontSize: "1rem", color: "#0f3b4f", fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em" }}>
            Web<span style={{ color: "#2c7da0" }}>Dev</span> Basics
          </span>
        </div>

        {/* Links */}
        <div style={{ display: "flex", gap: 6 }}>
          {links.map(link => {
            const isPlayground = link.id === "playground";
            const active = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 6,
                  padding: "0.35rem 1rem",
                  borderRadius: "2rem",
                  border: active
                    ? isPlayground ? "2px solid #1e6f5c" : "2px solid #2c7da0"
                    : "2px solid transparent",
                  background: active
                    ? isPlayground ? "#eaf4ee" : "#e9f3f9"
                    : "transparent",
                  color: active
                    ? isPlayground ? "#155a47" : "#1e4b6e"
                    : "#2c5a74",
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                <FontAwesomeIcon icon={link.icon} style={{ fontSize: "0.78rem" }} />
                {link.label}
                {isPlayground && (
                  <span style={{ background: active ? "#1e6f5c" : "#e9ecef", color: active ? "white" : "#4a6272", fontSize: "0.65rem", padding: "1px 7px", borderRadius: "1rem", fontWeight: 700 }}>
                    NEW
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
