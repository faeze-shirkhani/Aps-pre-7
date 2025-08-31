let products = [
  { id: 1, name: "iPhone 12 Pro", price: 1099.99 },
  { id: 2, name: "Samsung Galaxy S21", price: 999.99 },
  { id: 3, name: "Sony PlayStation 5", price: 499.99 },
  { id: 4, name: "MacBook Pro 16", price: 2399.99 },
  { id: 5, name: "DJI Mavic Air 2", price: 799.99 },
];

const getAllProducts = (req, res) => {
  console.log("GET /products");
  res.send(products);
};

const getProductById = (req, res) => {
  console.log("GET /products/:id");
  const { id } = req.params;
  const filtered = products.find((p) => p.id === parseInt(id));
  if (!filtered) {
    return res.status(404).json({ error: "product not found" });
  }
  res.send(filtered);
};

const postProduct = (req, res) => {
  const { name, price } = req.body;
  const newProduct = {
    id: products.length + 1,
  };
  if (name) {
    Object.assign(newProduct, { name: name });
  }
  if (price) {
    Object.assign(newProduct, { price: price });
  }
  products.push(newProduct);
  res.send(newProduct);
};

const patchProduct = (req, res) => {
  const { id } = req.params;
  const data = req.body;
  const filtered = products.find((p) => p.id === parseInt(id));
  if (!filtered) {
    return res.status(404).json({ error: "product not found" });
  }
  Object.assign(filtered, data);
  res.json({ message: `product ${id} updated`, products });
};

const deletProduct = (req, res) => {
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({ error: "product not found" });
  }
  const deletProduct = products.splice(index, 1);
  res.json({message :"deleted", deletProduct});
};

module.exports = {
  getAllProducts,
  getProductById,
  postProduct,
  patchProduct,
  deletProduct,
};
