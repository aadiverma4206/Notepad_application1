const db = require("../db");

const addText = (req, res) => {
    try {
        const { text } = req.body;

        if (!text || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid text is required"
            });
        }

        const sql = "INSERT INTO texts (text_content) VALUES (?)";

        db.query(sql, [text.trim()], (err, result) => {
            if (err) {
                console.error("Add Text Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            const getSQL = "SELECT id, text_content, created_at FROM texts WHERE id = ?";
            db.query(getSQL, [result.insertId], (err2, rows) => {
                if (err2) {
                    return res.status(201).json({
                        success: true,
                        message: "Text saved successfully",
                        insertId: result.insertId
                    });
                }
                return res.status(201).json({
                    success: true,
                    message: "Text saved successfully",
                    insertId: result.insertId,
                    data: rows[0]
                });
            });
        });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getAllTexts = (req, res) => {
    try {
        const sql = "SELECT id, text_content, created_at FROM texts ORDER BY id DESC";

        db.query(sql, (err, result) => {
            if (err) {
                console.error("Get All Texts Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            return res.status(200).json({
                success: true,
                count: result.length,
                data: result
            });
        });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const getTextById = (req, res) => {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        const sql = "SELECT id, text_content, created_at FROM texts WHERE id = ?";

        db.query(sql, [id], (err, result) => {
            if (err) {
                console.error("Get Text Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            if (result.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Text not found"
                });
            }

            return res.status(200).json({
                success: true,
                data: result[0]
            });
        });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const updateText = (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;

        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        if (!text || typeof text !== "string" || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Valid text is required"
            });
        }

        const sql = "UPDATE texts SET text_content = ? WHERE id = ?";

        db.query(sql, [text.trim(), id], (err, result) => {
            if (err) {
                console.error("Update Text Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Text not found"
                });
            }

            const getSQL = "SELECT id, text_content, created_at FROM texts WHERE id = ?";
            db.query(getSQL, [id], (err2, rows) => {
                if (err2) {
                    return res.status(200).json({
                        success: true,
                        message: "Text updated successfully"
                    });
                }
                return res.status(200).json({
                    success: true,
                    message: "Text updated successfully",
                    data: rows[0]
                });
            });
        });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

const deleteText = (req, res) => {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid ID"
            });
        }

        const sql = "DELETE FROM texts WHERE id = ?";

        db.query(sql, [id], (err, result) => {
            if (err) {
                console.error("Delete Text Error:", err);
                return res.status(500).json({
                    success: false,
                    message: "Database error",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Text not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Text deleted successfully"
            });
        });
    } catch (error) {
        console.error("Server Error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

module.exports = {
    addText,
    getAllTexts,
    getTextById,
    updateText,
    deleteText
};