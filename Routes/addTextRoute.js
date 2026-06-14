const express = require("express");
const router = express.Router();

const {
    addText,
    getAllTexts,
    getTextById,
    updateText,
    deleteText
} = require("../Controller/addTextController");

router.post("/addText", addText);

router.get("/texts", getAllTexts);

router.get("/texts/:id", getTextById);

router.put("/texts/:id", updateText);

router.delete("/texts/:id", deleteText);

module.exports = router;