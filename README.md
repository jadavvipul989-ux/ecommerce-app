# ecommerce-app
# 🛒 ShopMERN — Full-Stack E-Commerce App

A production-ready MERN stack e-commerce platform with JWT authentication, Redux Toolkit state management, Tailwind CSS UI, and a full Admin Dashboard.

---

## 🗂️ Project Structure

```
/ecommerce-app
  ├── /backend
  │    ├── /config
  │    │    └── db.js                  # MongoDB connection
  │    ├── /controllers
  │    │    ├── userController.js      # Auth, profile, admin user management
  │    │    ├── productController.js   # CRUD, search, reviews
  │    │    └── orderController.js     # Create, pay, deliver
  │    ├── /middleware
  │    │    ├── authMiddleware.js      # JWT protect + admin guard
  │    │    └── errorMiddleware.js     # Custom 404 + error handler
  │    ├── /models
  │    │    ├── userModel.js           # Mongoose User schema (bcrypt)
  │    │    ├── productModel.js        # Product + Review sub-schema
  │    │    └── orderModel.js          # Order with items, shipping, payment
  │    ├── /routes
  │    │    ├── userRoutes.js          # /api/users
  │    │    ├── productRoutes.js       # /api/products
  │    │    └── orderRoutes.js         # /api/orders
  │    ├── /utils
  │    │    └── generateToken.js       # JWT + HTTP-only cookie setter
  │    ├── .env.example
  │    ├── package.json
  │    └── server.js                   # Express entry point
  │
  ├── /frontend
  │    ├── /src
  │    │    ├── /components
  │    │    │    ├── /layout
  │    │    │    │    ├── Header.js        # Navbar, search, cart badge
  │    │    │    │    ├── Footer.js
  │    │    │    │    └── UIComponents.js  # Loader, Message, Rating, etc.
  │    │    │    └── /product
  │    │    │         └── ProductCard.js
  │    │    ├── /screens
  │    │    │    ├── HomeScreen.js         # Product grid, search, category filter
  │    │    │    ├── ProductScreen.js      # Detail page + reviews
  │    │    │    ├── CartScreen.js         # Cart with qty controls
  │    │    │    ├── LoginScreen.js
  │    │    │    ├── RegisterScreen.js
  │    │    │    ├── ProfileScreen.js      # Profile + order history
  │    │    │    ├── ShippingScreen.js     # Checkout Step 1
  │    │    │    ├── PaymentScreen.js      # Checkout Step 2
  │    │    │    ├── PlaceOrderScreen.js   # Checkout Step 3
  │    │    │    ├── OrderScreen.js        # Order detail
  │    │    │    └── /admin
  │    │    │         ├── AdminDashboard.js
  │    │    │         ├── AdminProducts.js
  │    │    │         ├── AdminProductEdit.js
  │    │    │         ├── AdminOrders.js
  │    │    │         └── AdminUsers.js
  │    │    ├── /slices
  │    │    │    ├── authSlice.js       # Login, register, logout, updateProfile
  │    │    │    ├── cartSlice.js       # Add/remove/update, localStorage persist
  │    │    │    ├── productSlice.js    # Fetch, create, update, delete, review
  │    │    │    └── orderSlice.js      # Create, fetch, deliver
  │    │    ├── /utils
  │    │    │    └── api.js             # Axios instance with interceptors
  │    │    ├── store.js                # Redux store
  │    │    ├── App.js                  # Routes + route guards
  │    │    ├── index.js                # React DOM + Provider + Router
  │    │    └── index.css               # Tailwind directives + custom classes
  │    ├── tailwind.config.js
  │    ├── postcss.config.js
  │    └── package.json
  │
  ├── package.json   # Root with concurrently dev script
  └── README.md
```

---

## ⚡ Quick Start

### 1. Clone & Install

```bash
git clone <your-repo>
cd ecommerce-app
npm run install:all
```

### 2. Configure Environment

```bash
cd backend
cp .env.example .env
# Edit .env and fill in your MONGO_URI and JWT_SECRET
```

### 3. Run in Development (both servers)

```bash
# From root
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

---

## 🔑 API Endpoints

### Users `/api/users`
| Method | Path               | Access        | Description           |
|--------|--------------------|---------------|-----------------------|
| POST   | `/`                | Public        | Register              |
| POST   | `/login`           | Public        | Login                 |
| POST   | `/logout`          | Public        | Logout                |
| GET    | `/profile`         | Private       | Get profile           |
| PUT    | `/profile`         | Private       | Update profile        |
| GET    | `/`                | Admin         | Get all users         |
| DELETE | `/:id`             | Admin         | Delete user           |

### Products `/api/products`
| Method | Path               | Access        | Description           |
|--------|--------------------|---------------|-----------------------|
| GET    | `/`                | Public        | List (search + filter)|
| GET    | `/top`             | Public        | Top rated (3)         |
| GET    | `/:id`             | Public        | Single product        |
| POST   | `/`                | Admin         | Create product        |
| PUT    | `/:id`             | Admin         | Update product        |
| DELETE | `/:id`             | Admin         | Delete product        |
| POST   | `/:id/reviews`     | Private       | Create review         |

### Orders `/api/orders`
| Method | Path               | Access        | Description           |
|--------|--------------------|---------------|-----------------------|
| POST   | `/`                | Private       | Create order          |
| GET    | `/myorders`        | Private       | My orders             |
| GET    | `/:id`             | Private       | Order by ID           |
| PUT    | `/:id/pay`         | Private       | Mark as paid          |
| GET    | `/`                | Admin         | All orders            |
| PUT    | `/:id/deliver`     | Admin         | Mark as delivered     |

---

## 🌟 Features

- **JWT Auth** stored in HTTP-only cookies (XSS-safe)
- **bcrypt** password hashing
- **Redux Toolkit** with async thunks
- **localStorage cart** persistence across sessions
- **3-step checkout**: Shipping → Payment → Review & Place
- **Admin Dashboard**: Revenue stats, product CRUD, order management, user management
- **Product search** with keyword + category filtering + pagination
- **Customer reviews** with star ratings
- **Responsive** Tailwind CSS UI with custom component classes
- **Custom error middleware** for clean API error responses

---

## 🛠️ Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, Redux Toolkit, React Router 6 |
| Styling    | Tailwind CSS 3                          |
| HTTP       | Axios (with interceptors)               |
| Backend    | Node.js, Express 4                      |
| Database   | MongoDB (Atlas), Mongoose               |
| Auth       | JWT, bcryptjs, HTTP-only cookies        |

---

## 💡 Pro Tips

- **Database**: Use [MongoDB Atlas](https://www.mongodb.com/atlas) for a free cloud database
- **Images**: Integrate [Cloudinary](https://cloudinary.com/) for product image uploads
- **Payments**: Add real payments with [Stripe API](https://stripe.com/docs)
- **Deployment**: Deploy backend to Railway/Render, frontend to Vercel/Netlify

---

## 🔐 Creating an Admin User

After registering normally, update the user in MongoDB:
```js
// In MongoDB Atlas or Compass
db.users.updateOne({ email: "admin@example.com" }, { $set: { isAdmin: true } })
```
