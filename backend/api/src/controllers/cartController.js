const cart = require('../services/cartService');

exports.list = (req, res) => res.json({ success: true, data: cart.materials });
exports.validate = (req, res) => res.json({ success: true, data: cart.validateItem(req.body) });
