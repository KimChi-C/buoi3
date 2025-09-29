// API/routes/location.v2.routes.js
const express = require('express');
const router = express.Router();

// API v2 có thể trả về JSON thay vì string
router.get('/',(req, res) => {
    res.send("xin chao Dai Hoc Dong A - Version 2")
})


module.exports = router;