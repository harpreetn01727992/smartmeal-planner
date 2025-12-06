"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <header style={{ padding: "15px 0", borderBottom: "1px solid #ddd" }}>
      <nav style={{ display: "flex", gap: "20px" }}>
        <Link href="/">Home</Link>
        <Link href="/recipes">Recipes</Link>
        <Link href="/mealplan">Meal Plan</Link>
        <Link href="/grocery">Grocery List</Link>
      </nav>
    </header>
  );
}
