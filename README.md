# Raindew — Family Centers and Pharmacy

This is my assignment project — a full-stack e-commerce web application. I built it using React.js for the frontend, Node.js + Express.js for the backend, and MongoDB as the database.

The project has three parts:
- A customer-facing website where users can browse products
- An admin panel to manage banners, categories, and products
- A REST API backend that connects both

---

## What I Built

### Customer Website
- Home page with a banner slider, grocery categories, and trending products
- Product listing page with category filter and sort options
- Product detail page with image gallery, price details, and Add to Cart button
- Fully responsive on mobile, tablet, and desktop

### Admin Panel
- Dashboard showing total banners, categories, and products
- Banner management — add, edit, delete banners with image upload
- Category management — add, edit, delete categories with image upload
- Product management — add, edit, delete products with multiple image upload

### Backend APIs
- REST APIs for banners, categories, and products
- Image upload using Multer
- Error handling middleware
- MongoDB with Mongoose

---

## Tech Stack

- **Frontend:** React.js, Vite, Axios, React Router
- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Image Upload:** Multer
- **Styling:** CSS (custom, no UI library)

---

## How to Run This Project

You need Node.js and MongoDB installed on your machine.

### Step 1 — Clone the repo

```bash
git clone https://github.com/Ritikpanditonly/Raindew.git
cd raindew
```

### Step 2 — Start the Backend

```bash
cd backend
npm install
```

Now create a `.env` file inside the `backend` folder:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/raindew
```

Then start the server:

```bash
npm run dev
```

Backend will run at: `http://localhost:5000`

You should see: `MongoDB Connected` and `Server running on port 5000`

### Step 3 — Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will run at: `http://localhost:5174`

### Step 4 — Start the Admin Panel

Open another terminal:

```bash
cd admin
npm install
npm run dev
```



## How to Run

Open 3 terminals:

Terminal 1 (Backend):
cd backend
npm run dev

Terminal 2 (Frontend):
cd frontend  
npm run dev

Terminal 3 (Admin):
cd admin
npm run dev
Admin panel will run at: `http://localhost:5173`

---



## Project Folder Structure

```
raindew/
│
├── frontend/                  # Customer website
│   ├── public/
│   │   └── assets/
│   │       └── logo/          # Raindew logo
│   └── src/
│       ├── api/               # Axios base config
│       ├── components/        # Header, Banner, Category, ProductCard, Footer
│       ├── context/           # Cart context
│       ├── hooks/             # useFetch hook
│       ├── pages/             # Home, ProductList, ProductDetail
│       ├── services/          # API service functions
│       └── App.jsx
│
├── admin/                     # Admin panel
│   └── src/
│       ├── components/        # Sidebar, Navbar, Forms
│       ├── pages/             # Dashboard, Banners, Categories, Products
│       ├── utils/             # Axios config
│       └── App.jsx
│
└── backend/                   # REST API server
    ├── config/                # MongoDB connection
    ├── controllers/           # Business logic
    ├── middleware/            # Error handler, Multer upload
    ├── models/                # Mongoose schemas
    ├── routes/                # API routes
    ├── uploads/               # Uploaded images stored here
    ├── .env                   # Environment variables (not committed)
    ├── .env.example           # Sample env file
    └── server.js              # Entry point
```

---

## API Endpoints

### Banners — `/api/banners`

| Method | URL | What it does |
|--------|-----|--------------|
| GET | /api/banners | Get all banners |
| POST | /api/banners | Add new banner |
| PUT | /api/banners/:id | Update a banner |
| DELETE | /api/banners/:id | Delete a banner |

### Categories — `/api/categories`

| Method | URL | What it does |
|--------|-----|--------------|
| GET | /api/categories | Get all categories |
| POST | /api/categories | Add new category |
| PUT | /api/categories/:id | Update a category |
| DELETE | /api/categories/:id | Delete a category |

### Products — `/api/products`

| Method | URL | What it does |
|--------|-----|--------------|
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get single product |
| POST | /api/products | Add new product |
| PUT | /api/products/:id | Update a product |
| DELETE | /api/products/:id | Delete a product |

---

## Database Setup

I used MongoDB locally. Just make sure MongoDB is running on your machine and add this to your `.env` file:

```
MONGO_URI=mongodb://localhost:27017/raindew
```

If you want to use MongoDB Atlas (cloud), replace the URI with your Atlas connection string.

The database and collections are created automatically when you first run the server and add data through the admin panel.

---

## Important Notes

- The `uploads/` folder is in `.gitignore` — images uploaded locally won't appear on someone else's machine. They need to re-upload from the admin panel.
- The `.env` file is also in `.gitignore` — use `.env.example` as reference.
- All three servers (backend, frontend, admin) need to be running at the same time for everything to work.
- Admin panel runs on port 5173, customer site on 5174, backend on 5000.

---

## Assignment Requirements Checklist

**Frontend**
- [x] Header with Logo, Search Bar, Navigation
- [x] Home Page — Banner Section
- [x] Home Page — Grocery Category Section
- [x] Home Page — Product Listing Section
- [x] Product Detail Page — Images, Info, Price, Add to Cart
- [x] Responsive Design — Mobile, Tablet, Desktop

**Backend**
- [x] Banner Management — Add, Edit, Delete, List
- [x] Category Management — Add, Edit, Delete, List
- [x] Product Management — Add, Edit, Delete, List, Detail

**Admin Panel**
- [x] Dashboard with basic statistics
- [x] Banner Management — CRUD
- [x] Category Management — CRUD
- [x] Product Management — CRUD with image upload

**Technical**
- [x] React.js Frontend
- [x] Node.js + Express.js Backend
- [x] MongoDB Database
- [x] REST API Integration
- [x] GitHub Repository
- [x] Clean folder structure
- [x] Basic validation and error handling

---

## Author

**Ritik Pandey**
- GitHub: [@Ritikpanditonly](https://github.com/Ritikpanditonly)
- Email: pandeyritik236@gmail.com
