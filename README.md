# 🚀 Performance Optimized User Directory

A scalable and performance-focused React application that implements efficient search and filtering for large datasets with a clean, minimal and responsive UI.

---

## 📌 Overview

This project demonstrates how to handle large datasets efficiently in a React application while maintaining smooth UI responsiveness and performance.

It includes:

- API-based data fetching
- Debounced search input
- Memoized filtering
- Pagination for optimized rendering
- Clean and professional UI design
- Modular component architecture
- Custom hooks for logic separation

---

## 🎯 Problem Statement

When working with large datasets, continuous filtering on every keystroke can cause:

- UI lag
- Excessive JavaScript execution
- Unnecessary re-renders
- Poor user experience

This project solves those problems using modern React performance optimization techniques.

---

## 🛠️ Tech Stack

- React (Functional Components + Hooks)
- Vite
- JavaScript (ES6+)
- CSS (Modern, clean styling)
- REST API (DummyJSON)

---

## ⚡ Performance Optimizations Implemented

### 1️⃣ Debounced Search

Reduces unnecessary filtering execution by waiting 300ms after the user stops typing before triggering the filter logic.

**Benefit:**
- Prevents multiple expensive computations
- Improves typing responsiveness
- Reduces UI blocking

---

### 2️⃣ Memoization (`useMemo`)

Wraps filtering logic to ensure recalculation only when dependencies change.

**Benefit:**
- Avoids redundant filtering
- Improves render efficiency
- Keeps UI smooth

---

### 3️⃣ Pagination

Limits DOM rendering by displaying only a subset of records per page.

**Benefit:**
- Reduces DOM load
- Improves rendering performance
- Enhances scalability for large datasets

---

### 4️⃣ Custom Hook (`useUsers`)

Separates data-fetching logic from UI components.

**Benefit:**
- Cleaner architecture
- Reusable logic
- Better maintainability
- Easier testing

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── SearchInput.jsx
│   ├── FilterDropdown.jsx
│   ├── ResultsList.jsx
│   ├── Pagination.jsx
│
├── hooks/
│   ├── useDebounce.js
│   ├── useUsers.js
│
├── utils/
│   └── filterUtils.js
│
└── App.jsx
```

---

## 📡 API Used

Data is fetched from:

```
https://dummyjson.com/users
```

---

## ▶️ Getting Started

### 1️⃣ Clone the repository

```
git clone https://github.com/your-username/performance-search-app.git
```

### 2️⃣ Install dependencies

```
npm install
```

### 3️⃣ Run the project

```
npm run dev
```

---

## 🎨 UI Features

- Clean modern layout
- Responsive design
- Smooth interactions
- Clear visual hierarchy
- Optimized scrolling experience
- Minimal and professional color scheme

---

## 📈 Scalability Improvements (Future Enhancements)

- Server-side filtering & pagination
- Virtualized list rendering (react-window)
- Caching strategies
- Sorting functionality
- Dark mode
- Backend integration
- Infinite scrolling

---

## 💡 What This Project Demonstrates

- Strong understanding of React hooks
- Performance optimization techniques
- Clean component architecture
- Separation of concerns
- Scalable UI design
- Real-world problem-solving
- Efficient large dataset handling






---

⭐ If you found this project useful, feel free to give it a star!
