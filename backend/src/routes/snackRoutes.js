const express = require('express');
const router = express.Router();
const snackController = require('../controllers/snackController');

router.get('/', snackController.index);
router.get('/category/:categoria', snackController.findByCategory);
router.get('/search/:nome', snackController.search);
router.post('/', snackController.store);
router.get('/:id', snackController.show);
router.put('/:id', snackController.update);
router.delete('/:id', snackController.destroy);

module.exports = router;
