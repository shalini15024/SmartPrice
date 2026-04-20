import React, { useState, useEffect } from "react";
import { useSuggestions } from "../hooks/useSuggestions.js";

export default function SearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const { suggestions } = useSuggestions(query);

  const submit = (q = query) => {
    if (!q.trim()) return;
    setQuery(q);
    setShowDropdown(false);
    onSearch(q);
  };

  useEffect(() => {
    setShowDropdown(suggestions.length > 0 && query.length > 1);
  }, [suggestions, query]);

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: "760px" }}>
      
      {/* SEARCH INPUT + BUTTON */}
      <div style={{ display: "flex", gap: "12px", width: "100%" }}>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Search... e.g. iPhone 15 Pro, Samsung TV"

          style={{
            flex: 1,
            minWidth: 0,
            background: "rgba(255,255,255,0.07)",
            border: "2px solid rgba(255,255,255,0.15)",
            color: "#f0f0ff",
            fontFamily: "'Outfit', sans-serif",
            fontSize: "1rem",
            fontWeight: 500,
            padding: "16px 22px",
            borderRadius: "14px",
            outline: "none",
            transition: "all 0.2s",
          }}

          onFocus={(e) => {
            e.target.style.border = "2px solid #7c6aff";
            e.target.style.boxShadow = "0 0 0 4px rgba(124,106,255,0.2)";
            e.target.style.background = "rgba(255,255,255,0.1)";
            if (suggestions.length > 0) setShowDropdown(true);
          }}

          onBlur={(e) => {
            e.target.style.border = "2px solid rgba(255,255,255,0.15)";
            e.target.style.boxShadow = "none";
            e.target.style.background = "rgba(255,255,255,0.07)";
            setTimeout(() => setShowDropdown(false), 160);
          }}
        />

        {/* SEARCH BUTTON */}
        <button
          onClick={() => submit()}
          disabled={loading}

          style={{
            flexShrink: 0,
            background: loading
              ? "rgba(124,106,255,0.4)"
              : "linear-gradient(135deg, #7c6aff 0%, #a78bfa 100%)",
            color: "#fff",
            border: "none",
            padding: "16px 32px",
            borderRadius: "14px",
            fontFamily: "'Outfit', sans-serif",
            fontSize: "1rem",
            fontWeight: 800,
            cursor: loading ? "not-allowed" : "pointer",
            whiteSpace: "nowrap",
            boxShadow: loading
              ? "none"
              : "0 4px 28px rgba(124,106,255,0.55)",
            transition: "transform 0.2s, box-shadow 0.2s",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}

          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 10px 40px rgba(124,106,255,0.7)";
            }
          }}

          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "none";
            e.currentTarget.style.boxShadow =
              "0 4px 28px rgba(124,106,255,0.55)";
          }}
        >
          {loading ? (
            <>
              <span
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  border: "2px solid rgba(255,255,255,0.3)",
                  borderTopColor: "#fff",
                  display: "inline-block",
                  animation: "spin 0.7s linear infinite",
                }}
              />
              Searching…
            </>
          ) : (
            <>🔍 Compare Prices</>
          )}
        </button>
      </div>

      {/* SUGGESTIONS DROPDOWN */}
      {showDropdown && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            left: 0,
            right: 0,
            background: "#141428",
            border: "1px solid #353560",
            borderRadius: "14px",
            overflow: "hidden",
            boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
            zIndex: 50,
          }}
        >
          {suggestions.map((s) => (
            <button
              key={s}
              onMouseDown={() => submit(s)}

              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                padding: "13px 22px",
                background: "transparent",
                border: "none",
                borderBottom: "1px solid #2a2a4a",
                color: "#c0c0e0",
                fontSize: ".9rem",
                fontFamily: "'Outfit',sans-serif",
                fontWeight: 500,
                cursor: "pointer",
              }}

              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1a1a32";
                e.currentTarget.style.color = "#f0f0ff";
              }}

              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "#c0c0e0";
              }}
            >
              🔍 {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}