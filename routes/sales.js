const express = require('express')
const router= express.Router()
const {creatSales,getSale,deleteSale}= require("../controllers/sales")

router.post("/", creatSales)
router.get("/", getSale)
router.delete("/:id", deleteSale)
module.exports= router