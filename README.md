# 🚀 React Component Development Assignment

This project contains **two reusable UI components** built with **React, TypeScript, TailwindCSS, and Storybook**.  
The focus was on creating flexible, accessible, and scalable components with modern patterns.  

---

## 📂 Components

### 1. InputField
A flexible text input component with multiple states, variants, and sizes.  

**Features:**
- Label, placeholder, helper text, and error message  
- States: disabled, invalid, loading  
- Variants: `filled`, `outlined`, `ghost`  
- Sizes: `sm`, `md`, `lg`  
- Clear button ✨  
- Password toggle ✨  
- Light & dark theme support  

---

### 2. DataTable
A reusable table for displaying tabular data with interactivity.  

**Features:**
- Display tabular data  
- Column sorting (asc/desc)  
- Row selection (single/multiple)  
- Loading state (spinner)  
- Empty state (friendly message)  

---

## 🛠️ Tech Stack
- **React 18 + TypeScript**  
- **Tailwind CSS** for styling  
- **Storybook** for documentation & preview  
- **Vite** for development  

---

## ⚡ Getting Started

### 1️⃣ Clone the repository
```bash
git clone https://github.com/<>/<repo-name>.git
cd <repo-name>
2️⃣ Install dependencies
npm install
3️⃣ Run the development server
npm run dev
App will be available at 👉 http://localhost:5173


📖 Storybook

To explore components in isolation:

npm run storybook
This opens Storybook at 👉 http://localhost:6006

🚀 Deployment (Chromatic)

This project uses Chromatic to host Storybook online.

To publish:

npx chromatic --project-token=<>

🧪 Testing

Basic component tests included. Run with:

npm run test

💡 Approach

Designed components with scalability in mind (separate folders, typed props).

Used TypeScript interfaces to enforce strict typing.

Focused on accessibility by adding labels, error states, and ARIA roles.

Storybook used for documentation + interactive previews.


👩‍💻 Author

Developed by Shreya Pravin Kosabe
✨ Multipassionate developer exploring UI engineering & modern front-end patterns.
