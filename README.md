# React Routing with Dynamic and Protected Routes

## Objective
This project demonstrates **dynamic routing** and **protected routes** in a React application using **React Router**, **localStorage-based authentication**, and **API data fetching**.

It shows how to:
- Protect routes based on login state
- Implement dynamic routes using URL parameters
- Navigate without page reloads (SPA behavior)

---

## Features

### 1. Home Page (Public)
- Route: `/`
- Accessible to all users
- Displays:
Welcome to Home Page

markdown
Copy code
- Provides navigation to Login page

---

### 2. Login Page (Public)
- Route: `/login`
- Contains:
- Email input
- Password input
- Login button
- Valid credentials:
- Email: `admin@gmail.com`
- Password: `admin@123`

#### Login Behavior
- On success:
- Stores `isLoggedIn=true` in `localStorage`
- Redirects user to `/todos`
- On failure:
- Displays error message:
  ```
  Invalid email or password
  ```

---

### 3. Todos Page (Protected)
- Route: `/todos`
- Accessible **only when logged in**
- If user is not logged in:
- Redirects to `/login`
- Fetches todos from:
https://jsonplaceholder.typicode.com/todos

markdown
Copy code
- Displays **first 10 todos**
- Todos are displayed as clickable cards
- Clicking a todo navigates to:
/todos/:todoId

yaml
Copy code

---

### 4. Todo Details Page (Protected + Dynamic)
- Route: `/todos/:todoId`
- Accessible **only when logged in**
- Uses `useParams` to read `todoId` from URL
- Fetches single todo using:
https://jsonplaceholder.typicode.com/todos/:todoId

yaml
Copy code
- Displays:
- Todo ID
- Title
- Completion status (Completed / Not Completed)

---

### 5. Protected Routing
- Implemented using a custom `ProtectedRoute` component
- Uses:
- `Navigate` for redirection
- `localStorage` for authentication state
- Routes protected:
- `/todos`
- `/todos/:todoId`

---

### 6. Logout (Bonus Feature)
- Available on protected pages
- Clears `localStorage`
- Redirects user to `/login`

---

## Technologies Used
- React
- React Router DOM
- JavaScript
- CSS
- JSONPlaceholder API

---

## Folder Structure

src/
├─ components/
│ ├─ Navbar.jsx
│ └─ ProtectedRoute.jsx
├─ pages/
│ ├─ Home.jsx
│ ├─ Login.jsx
│ ├─ Todos.jsx
│ └─ TodoDetails.jsx
├─ App.jsx
├─ main.jsx
└─ index.css

yaml
Copy code

---

## Key Learning Outcomes
- Implementing client-side routing with React Router
- Creating protected routes using authentication logic
- Using dynamic routes with `useParams`
- Managing navigation using `Navigate`
- Building SPA applications without page reloads

---

## Conclusion
This project demonstrates a real-world React routing setup with authentication, protected routes, and dynamic routing. It provides a strong foundation for building scalable React applications and prepares for advanced routing and state management concepts.
