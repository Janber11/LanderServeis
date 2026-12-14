const router = require('express').Router();
const controller = require('../controllers/cartController');

router.get('/', controller.list);
router.post('/validate', controller.validate);

module.exports = router;
