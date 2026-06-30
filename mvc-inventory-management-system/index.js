import express from 'express';
import path from 'path';
import session from 'express-session';
import ejsLayouts from 'express-ejs-layouts';

import ProductController from './src/controllers/products.controller.js';
import UserController from './src/controllers/user.controller.js';
import { uploadFile } from './src/middlewares/file-upload.middleware.js';
import { validateRequest } from './src/middlewares/validation.middleware.js';

const app = express();
const PORT = process.env.PORT || 3100;

const productController = new ProductController();
const userController = new UserController();

// Serve static assets such as CSS, client-side JavaScript, and uploaded images.
app.use(express.static(path.join(path.resolve(), 'public')));

// Parse form submissions sent from EJS views.
app.use(express.urlencoded({ extended: true }));

// Configure EJS with a shared layout file.
app.set('view engine', 'ejs');
app.set('views', path.join(path.resolve(), 'src', 'views'));
app.use(ejsLayouts);

// Configure sessions for login state.
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'inventory-app-secret',
    resave: false,
    saveUninitialized: false,
  })
);

// Make the logged-in user available to every EJS view.
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Product routes.
app.get('/', productController.getProducts);
app.get('/new', productController.getAddProductForm);
app.post(
  '/',
  uploadFile.single('imageUrl'),
  validateRequest,
  productController.addNewProduct
);
app.get('/update-product/:id', productController.getUpdateProductView);
app.post('/update-product/:id', productController.postUpdateProduct);
app.post('/delete-product/:id', productController.postDelete);

// User routes.
app.get('/register', userController.getRegister);
app.post('/register', userController.newRegistration);
app.get('/login', userController.getLogin);
app.post('/login', userController.login);
app.post('/logout', userController.logout);

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
