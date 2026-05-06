# 🍽️ Meals Explorer App

A React-based meals listing application that fetches and displays meal recipes using the FreeAPI Meals API.

The application presents meals in a clean, structured, and visually appealing layout, making it easy for users to browse recipes and meal information.

---

## 🚀 Features

- ✅ Fetch meals dynamically from API

- ✅ Display meals in responsive card layout

- ✅ Show meal image, title, and category

- ✅ Responsive and clean UI

- ✅ Loading and error state handling

- ✅ Built with React functional components and hooks

---

## ⚙️ Tech Stack

### Frontend

- React

- JavaScript

- CSS / Tailwind CSS

### API

- FreeAPI Meals API

API Endpoint:

```id="cklsm3"
https://api.freeapi.app/api/v1/public/meals
```

---

## 🏗️ Project Structure

```id="59ryar"
.
├── public/
├── src/
│   ├── components/
│   │   └── MealCard.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚡ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/meals-explorer-app.git
cd meals-explorer-app
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Start development server

```bash
npm run dev
```

---

### 4. Open in browser

```id="jlwmc8"
http://localhost:5173
```

---

## 📡 API Integration

The application fetches meal data using:

```js
const response = await fetch(
  "https://api.freeapi.app/api/v1/public/meals"
);
```

---

## 🧠 Core Concepts Used

### React Hooks

- `useState`

- `useEffect`

### Async Programming

- Fetch API

- Async/Await

### UI Rendering

- Dynamic list rendering

- Conditional rendering

- Reusable components

---

## 🖼️ Application Flow

1. User opens application

2. App fetches meals data from API

3. Meals are rendered as cards

4. User browses recipes in a clean layout

---

## 🎨 UI Design

The interface is designed for:

- Easy browsing

- Clear readability

- Responsive layouts

- Modern card-based structure

Each meal card may include:

- Meal image

- Meal name

- Category

- Tags / additional details

---

## 🛡️ Error Handling

The application handles:

- API request failures

- Invalid API responses

- Loading states

Example:

```js
try {
  const response = await fetch(API_URL);
  const data = await response.json();
  setMeals(data.data);
} catch (error) {
  console.error(error);
}
```

---

## 🧪 Example Component Structure

```jsx
function MealCard({ meal }) {
  return (
    <div className="meal-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h2>{meal.strMeal}</h2>
      <p>{meal.strCategory}</p>
    </div>
  );
}
```

---

## 🚀 Future Improvements

- 🔍 Search meals by name

- 🧾 Detailed recipe page

- ❤️ Favorite meals feature

- 🌍 Filter by category or cuisine

- 📱 Improved mobile responsiveness

- 🌙 Dark mode support

---

## 📊 Possible UI Enhancements

- Grid-based responsive layout

- Skeleton loading states

- Hover animations

- Pagination / infinite scroll

- Tailwind UI improvements

---

## 📜 License

MIT License

---

## 👨‍💻 Author

Built as a React practice project to improve:

- API integration skills

- Component-based architecture

- State management

- Frontend UI development

---

## ⭐ Learning Outcomes

By building this project, you learn:

- Working with REST APIs in React

- Rendering dynamic collections

- Managing component state

- Designing responsive user interfaces

- Structuring scalable React applications