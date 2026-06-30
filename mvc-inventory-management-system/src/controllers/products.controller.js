import ProductModel from '../models/products.model.js';

export default class ProductController {
  getProducts(req, res) {
    const products = ProductModel.get();
    return res.render('products', { products });
  }

  getAddProductForm(req, res) {
    return res.render('new-product', { errorMessage: null });
  }

  addNewProduct(req, res) {
    const { name, desc, price } = req.body;
    const imageUrl = `/images/${req.file.filename}`;

    ProductModel.add(name, desc, price, imageUrl);
    return res.redirect('/');
  }

  getUpdateProductView(req, res) {
    const product = ProductModel.getById(req.params.id);

    if (!product) {
      return res.status(404).send('Product not found');
    }

    return res.render('update-product', {
      product,
      errorMessage: null,
    });
  }

  postUpdateProduct(req, res) {
    const isUpdated = ProductModel.update(req.body);

    if (!isUpdated) {
      return res.status(404).send('Product not found');
    }

    return res.redirect('/');
  }

  postDelete(req, res) {
    const isDeleted = ProductModel.delete(req.params.id);

    if (!isDeleted) {
      return res.status(404).send('Product not found');
    }

    return res.sendStatus(204);
  }
}
