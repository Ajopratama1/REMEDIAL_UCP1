const express = require('express');
const daftarmenuController = require('../controllers/daftarmenuControllers');
const router = express.Router();


router.get('/', daftarmenuController.index);
router.get('/create', daftarmenuController.createForm);
router.post('/', daftarmenuController.create);
router.get('/:id', daftarmenuController.show);
router.get('/:id/edit', daftarmenuController.editForm);
router.post('/:id/update', daftarmenuController.update);
router.post('/:id/delete', daftarmenuController.delete);

module.exports = router;