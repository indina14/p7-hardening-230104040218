module.exports = (err, req, res, next) => {
    console.error(err.stack); // Log error ke konsol [cite: 90]
    res.status(err.status || 500).json({
        status: "error",
        message: err.message || "Internal Server Error"
    }); // Mengembalikan response error seragam [cite: 91, 92, 93]
};