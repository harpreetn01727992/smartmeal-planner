# SmartMeal Planner – CPAN144 Group Project (Phase 3)

## Group Members
- Navdeep Kaur
- Harpreet Kaur

## 1. Project Objective
SmartMeal Planner helps users browse healthy meals, view details, and build a simple meal plan.  
It is built with Next.js (App Router), React components, and CSS Modules.

## 2. Main Features
- Navigation between Home, About, Products, Recipes, and Contact pages.
- Products page with:
  - List of meals (name, price, calories).
  - Search bar to filter meals by name.
  - "Add to plan" button with live selected count (useState).
- Dynamic product details page (`/products/[id]`) with description and calories.
- Recipes page with quick recipe ideas rendered through a lazy loaded `RecipeCard` component.
- Contact page with a controlled form (name, email, message) and a submitted confirmation.

## 3. State Management
- `useState` to manage:
  - Selected meal count on Products page.
  - Search term for filtering meals.
  - Contact form input values and submitted state.
  - (Optional) any extra state for recipes/meal plan.

## 4. Performance Optimization
- Used `next/dynamic` to lazy load the `RecipeCard` component on the Recipes page,
  so recipe UI loads only when needed.
- Used `next/image` for optimized image loading on the home page.
- Next.js App Router automatically provides route-based code splitting.

## 5. Code Structure
- `app/` – route segments and pages (Home, About, Products, Recipes, Contact, dynamic product page).
- `components/` – reusable UI: Header, Footer, Navbar, RecipeCard, MealItem, etc.
- `styles/` – `globals.css`, `layout.css`, and `products.module.css` for CSS Modules and shared styles.
- `public/` – static assets such as images.

## 6. Team Roles & Collaboration
- **Navdeep Kaur** – Routing setup, products and product details pages, state management, GitHub repository.
- **Harpreet Kaur** – Styling with CSS Modules, recipes and contact pages, README and presentation slides.

## 7. How to Run the Project
```bash
npm install
npm run dev
# open http://localhost:3000
# smartmeal-planner
