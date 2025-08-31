const { Router } = require("express");
const router = Router();
const {
  getAllProducts,
  getProductById,
  postProduct,
  patchProduct,
  deletProduct,
} = require("../controllers/products-controllers");

router.get("/", getAllProducts)

router.get("/:id", getProductById)

router.post("/", postProduct)

router.patch("/:id", patchProduct)

router.delete("/:id", deletProduct)

module.exports = router