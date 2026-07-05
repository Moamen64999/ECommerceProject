const Order = require('../models/Order');
exports.getAll = async (req, res) => res.json(await Order.find());
exports.create = async (req, res) => res.json(await new Order(req.body).save());