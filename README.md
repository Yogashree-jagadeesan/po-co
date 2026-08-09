# AI-Based PO-CO Attainment System

A web-based **AI-Based PO-CO Attainment System** designed to support academic administration, course outcome analysis, program outcome attainment, accreditation, IQAC, and institutional academic workflows.

This repository currently contains the **Login Frontend** of the Academic Management Portal.

---

## 👩‍💻 Project Team

**Project:** AI-Based PO-CO Attainment System

**Institution:** Panimalar Engineering College

### Contributors

| Name             | Year / Department  | Contribution          |
| ---------------- | ------------------ | --------------------- |
| **Yogashree J.** | III Year — AI & DS | Login Frontend        |
| Team Member 2    | TBD                | Backend               |
| Team Member 3    | TBD                | Database              |
| Team Member 4    | TBD                | Google Authentication |
| Team Member 5    | TBD                | PO-CO Attainment      |

> Update the table when team responsibilities are finalized.

---

## 🚀 Current Module

### Login Page

The current frontend includes:

* Professional login interface
* Organization logo
* Role selection
* Email / Username
* Password
* Show / Hide Password
* Remember Me
* Forgot Password
* Google Sign-In UI
* Client-side validation
* Responsive design
* Light/Dark theme UI
* Language selector UI

---

## 👥 Available Roles

The login page supports:

1. Super Admin
2. Principal
3. HOD / Head of Department
4. Faculty / Course Instructor
5. IQAC Coordinator
6. Accreditation / NBA Coordinator
7. Exam Cell
8. Department Coordinator
9. Student
10. Management / Academic Administrator

---

## 🛠️ Technology Stack

* **React 19**
* **Vite**
* **JavaScript / JSX**
* **Bootstrap 5**
* **Bootstrap Icons**
* **CSS**

Backend and database integration will be added separately.

---

## 📁 Project Structure

```text
ai-poco-attainment-system/
│
├── public/
│
├── src/
│   ├── assets/
│   │   └── logo.png
│   │
│   ├── components/
│   │   ├── RoleSelect.jsx
│   │   ├── PasswordInput.jsx
│   │   ├── GoogleSignInButton.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── LanguageSwitcher.jsx
│   │   ├── FeatureItem.jsx
│   │   └── TrustBadge.jsx
│   │
│   ├── pages/
│   │   └── Login.jsx
│   │
│   ├── styles/
│   │   └── login.css
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── package-lock.json
└── README.md
```

---

# ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Open the project

```bash
cd ai-poco-attainment-system
```

### 3. Install dependencies

```bash
npm install
```

If a dependency conflict occurs:

```bash
npm install --legacy-peer-deps
```

### 4. Start the application

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

# 🔨 Build

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

# 🔐 Current Authentication Status

The current project is **frontend-only**.

### Implemented

* Login UI
* Role selection
* Form validation
* Password visibility
* Google Sign-In button UI

### Not yet implemented

* Backend authentication
* Database
* JWT/session
* Real Google OAuth
* Forgot Password functionality
* Role-based authorization
* Dashboard redirection

These will be integrated during backend development.

---

# 🔗 Backend Integration

The frontend is expected to connect to APIs such as:

```text
POST /auth/login
POST /auth/google
```

Example login request:

```json
{
  "role": "Faculty / Course Instructor",
  "username": "user@college.edu",
  "password": "password"
}
```

The final API structure will be decided by the backend team.

---

# 🌐 Google Login

Google Sign-In is currently **UI/integration ready**.

For real Google authentication, the team must configure:

* Google OAuth Client ID
* Authorized JavaScript origins
* Google Identity Services
* Backend token verification

Do not store Google secrets or private credentials in the frontend.

---

# 🌿 Git & GitHub — Team Workflow

This is a **group project**, so every member must use Git for version control.

### Main branch

```text
main
```

`main` should contain the stable version of the project.

### Create your own branch

```bash
git checkout -b feature/login-frontend
```

Examples:

```text
feature/login-frontend
feature/backend-auth
feature/database
feature/google-login
feature/dashboard
```

---

# 📝 Commit Rules

Write a simple description of what you changed.

Examples:

```bash
git add .
git commit -m "Add login page"
```

```bash
git commit -m "Fix password visibility"
```

```bash
git commit -m "Add Google login UI"
```

```bash
git commit -m "Add authentication API"
```

---

# 🔄 Push Your Changes

```bash
git push origin feature/login-frontend
```

Then create a **Pull Request** on GitHub.

Another team member should review the changes before merging them into `main`.

---

# 👀 How to Check Who Changed Something

Git automatically records contributors and their changes.

### View commits

```bash
git log --oneline --all
```

### See who changed each line

```bash
git blame src/pages/Login.jsx
```

### See a specific commit

```bash
git show <commit-id>
```

This allows the team to track:

* Who edited the code
* What they changed
* When they changed it
* Which commit contained the change

---

# 📋 Team Change Log

| Date        | Contributor  | Module         | Change                             |
| ----------- | ------------ | -------------- | ---------------------------------- |
| 09-Aug-2026 | Yogashree J. | Login          | Created login frontend             |
| 09-Aug-2026 | Yogashree J. | UI             | Added role dropdown and validation |
| 09-Aug-2026 | Yogashree J. | Authentication | Added Google Login UI              |
| TBD         | Team Member  | Backend        | Authentication API                 |
| TBD         | Team Member  | Database       | User and role tables               |

Update this table whenever a **major feature** is completed.

Git commits should be used for detailed day-to-day change tracking.

---

# 📌 Current Status

| Feature                | Status      |
| ---------------------- | ----------- |
| Login UI               | ✅ Completed |
| Role Dropdown          | ✅ Completed |
| Password Toggle        | ✅ Completed |
| Form Validation        | ✅ Completed |
| Responsive Design      | ✅ Completed |
| Google Login UI        | ✅ Completed |
| Backend Authentication | ⏳ Pending   |
| Database               | ⏳ Pending   |
| Real Google OAuth      | ⏳ Pending   |
| Dashboard              | ⏳ Pending   |
| PO-CO Attainment       | ⏳ Pending   |
| Reports                | ⏳ Pending   |

---

# 👩‍💻 Developer Credit

**Developed by Yogashree J.**

**III Year — B.Tech. Artificial Intelligence and Data Science**

**Panimalar Engineering College**

**Contribution:** Login Frontend Development

---

# 📄 Project Status

**Project:** AI-Based PO-CO Attainment System
**Module:** Academic Management Portal — Login
**Version:** `v0.2.0`
**Status:** Frontend Login Completed
**Development Model:** Collaborative Git/GitHub Development

---

## ⭐ Note

This is a collaborative academic project. All contributors are expected to maintain proper Git branches, meaningful commits, code reviews, and documentation while developing their respective modules.
