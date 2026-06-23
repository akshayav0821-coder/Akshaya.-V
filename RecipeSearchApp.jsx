import React, { useState } from "react";

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0f1117",
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    color: "#e8e8e8",
    padding: "40px 20px",
  },
  container: {
    maxWidth: "640px",
    margin: "0 auto",
  },
  header: {
    marginBottom: "32px",
  },
  eyebrow: {
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#7c6af7",
    marginBottom: "8px",
  },
  title: {
    fontSize: "36px",
    fontWeight: "700",
    color: "#ffffff",
    margin: "0 0 6px 0",
    lineHeight: 1.15,
  },
  subtitle: {
    fontSize: "14px",
    color: "#6b7280",
    margin: 0,
  },
  searchWrapper: {
    position: "relative",
    marginBottom: "32px",
  },
  searchIcon: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#4b5563",
    fontSize: "16px",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "12px 14px 12px 40px",
    background: "#1a1d27",
    border: "1px solid #2a2d3a",
    borderRadius: "8px",
    color: "#e8e8e8",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  sectionLabel: {
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#4b5563",
    marginBottom: "14px",
  },
  card: {
    background: "#1a1d27",
    border: "1px solid #2a2d3a",
    borderRadius: "10px",
    padding: "20px",
    marginBottom: "12px",
    transition: "border-color 0.2s, transform 0.15s",
    cursor: "default",
  },
  cardHovered: {
    borderColor: "#7c6af7",
    transform: "translateY(-1px)",
  },
  cardTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  cardName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#ffffff",
    margin: 0,
  },
  tag: {
    fontSize: "11px",
    fontWeight: "600",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    background: "#2d2760",
    color: "#a89ef7",
    padding: "3px 8px",
    borderRadius: "4px",
  },
  cardDetails: {
    fontSize: "13px",
    color: "#9ca3af",
    margin: 0,
    lineHeight: 1.6,
  },
  empty: {
    textAlign: "center",
    padding: "48px 0",
    color: "#4b5563",
    fontSize: "14px",
  },
  emptyIcon: {
    fontSize: "32px",
    marginBottom: "12px",
  },
};

const recipes = [
  { id: 1, name: "Tomato Pasta", ingredient: "Tomato", details: "Pasta made with tomato sauce." },
  { id: 2, name: "Egg Fried Rice", ingredient: "Egg", details: "Rice mixed with eggs and vegetables." },
  { id: 3, name: "Chicken Curry", ingredient: "Chicken", details: "Spicy chicken curry recipe." },
];

function RecipeCard({ recipe }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{ ...styles.card, ...(hovered ? styles.cardHovered : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.cardTop}>
        <h3 style={styles.cardName}>{recipe.name}</h3>
        <span style={styles.tag}>{recipe.ingredient}</span>
      </div>
      <p style={styles.cardDetails}>{recipe.details}</p>
    </div>
  );
}

export default function App() {
  const [search, setSearch] = useState("");
  const [focused, setFocused] = useState(false);

  const filtered = recipes.filter((r) =>
    r.ingredient.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.header}>
          <p style={styles.eyebrow}>Kitchen</p>
          <h1 style={styles.title}>Recipe Search</h1>
          <p style={styles.subtitle}>Find recipes by ingredient</p>
        </div>

        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="e.g. Egg, Chicken, Tomato…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            style={{
              ...styles.input,
              borderColor: focused ? "#7c6af7" : "#2a2d3a",
            }}
          />
        </div>

        <p style={styles.sectionLabel}>
          {filtered.length} recipe{filtered.length !== 1 ? "s" : ""} found
        </p>

        {filtered.length > 0 ? (
          filtered.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)
        ) : (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>🍽️</div>
            <p>No recipes match "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
