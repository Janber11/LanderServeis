const router = require('express').Router();
const controller = require('../controllers/cartController');
const { authenticate } = require('../middleware/auth');

router.use(authenticate);

router.get('/', controller.list);
router.post('/validate', controller.validate);

module.exports = router;
