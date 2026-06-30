# MVC Inventory Management System

A simple Inventory Management System built with **Node.js**, **Express.js**, **EJS**, and the **MVC architecture**. The project allows users to manage product inventory through a clean web interface.

## Features

- View all inventory products
- Add new products with image upload
- Update existing product details
- Delete products with confirmation
- User registration and login
- Session-based login state
- Server-side form validation
- MVC-based project structure

## Tech Stack

- **Node.js**
- **Express.js**
- **EJS**
- **Express EJS Layouts**
- **Express Session**
- **Express Validator**
- **Multer**
- **Bootstrap**

## Project Structure

```text
mvc-inventory-management-system/
├── index.js
├── package.json
├── package-lock.json
├── README.md
├── .gitignore
├── public/
│   ├── main.js
│   ├── css/
│   │   └── styles.css
│   └── images/
│       └── .gitkeep
└── src/
    ├── controllers/
    │   ├── products.controller.js
    │   └── user.controller.js
    ├── middlewares/
    │   ├── file-upload.middleware.js
    │   └── validation.middleware.js
    ├── models/
    │   ├── products.model.js
    │   └── user.model.js
    └── views/
        ├── layout.ejs
        ├── products.ejs
        ├── new-product.ejs
        ├── update-product.ejs
        ├── login.ejs
        └── registration.ejs
```

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd mvc-inventory-management-system
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

The app will run at:

```text
http://localhost:3100
```

## Environment Variables

You can optionally set a session secret from your terminal before starting the app:

```bash
SESSION_SECRET=your-secret-key npm start
```

The project also works without this variable because a default development secret is already provided in `index.js`.

## Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Display all products |
| GET | `/new` | Show add product form |
| POST | `/` | Add a new product |
| GET | `/update-product/:id` | Show update product form |
| POST | `/update-product/:id` | Update product details |
| POST | `/delete-product/:id` | Delete a product |
| GET | `/register` | Show registration form |
| POST | `/register` | Register a user |
| GET | `/login` | Show login form |
| POST | `/login` | Login user |
| POST | `/logout` | Logout user |

## Default Login Credentials

You can use these demo accounts:

```text
Email: bibek@gmail.com
Password: 1234

Email: mallika@gmail.com
Password: 1234
```

## Notes

- Product and user data are stored in in-memory arrays, so data resets when the server restarts.
- Uploaded product images are saved inside `public/images/`.
- `node_modules/` is ignored and should not be uploaded to GitHub. Run `npm install` after cloning.

## Future Improvements

- Add database support using MongoDB or MySQL
- Add protected routes for inventory actions
- Add password hashing
- Add product search and category filters
- Add flash messages for success and error alerts
