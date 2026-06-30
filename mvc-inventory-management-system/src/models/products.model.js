export default class ProductModel {
  constructor(id, name, desc, price, imageUrl) {
    this.id = Number(id);
    this.name = name;
    this.desc = desc;
    this.price = Number(price);
    this.imageUrl = imageUrl;
  }

  static get() {
    return products;
  }

  static add(name, desc, price, imageUrl) {
    const product = new ProductModel(
      getNextProductId(),
      name,
      desc,
      price,
      imageUrl
    );

    products.push(product);
    return product;
  }

  static getById(id) {
    return products.find((product) => product.id === Number(id));
  }

  static update(productData) {
    const index = products.findIndex(
      (product) => product.id === Number(productData.id)
    );

    if (index === -1) {
      return false;
    }

    products[index] = new ProductModel(
      productData.id,
      productData.name,
      productData.desc,
      productData.price,
      productData.imageUrl
    );

    return true;
  }

  static delete(id) {
    const index = products.findIndex((product) => product.id === Number(id));

    if (index === -1) {
      return false;
    }

    products.splice(index, 1);
    return true;
  }
}

function getNextProductId() {
  if (products.length === 0) {
    return 1;
  }

  return Math.max(...products.map((product) => product.id)) + 1;
}

const products = [
  new ProductModel(
    1,
    'Product 1',
    'Description for product 1',
    19.99,
    'https://m.media-amazon.com/images/I/51-nXsSRfZL._SX328_BO1,204,203,200_.jpg'
  ),
  new ProductModel(
    2,
    'Product 2',
    'Description for product 2',
    29.99,
    'https://m.media-amazon.com/images/I/51xwGSNX-EL._SX356_BO1,204,203,200_.jpg'
  ),
  new ProductModel(
    3,
    'Product 3',
    'Description for product 3',
    39.99,
    'https://m.media-amazon.com/images/I/31PBdo581fL._SX317_BO1,204,203,200_.jpg'
  ),
];
