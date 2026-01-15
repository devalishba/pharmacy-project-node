const express = require('express')
const {creatMedicine,getMedicine,getSingleMedicine,deleteMedicine,editMedicine}= require("../controllers/medicine")
const router= express.Router()

router.post("/", creatMedicine)
router.get("/", getMedicine)
router.get("/:id", getSingleMedicine)
router.delete("/:id", deleteMedicine)
router.patch('/:id', editMedicine)
 module.exports= router