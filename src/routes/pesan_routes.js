const express = require('express');
const router = express.Router();
const {
  createPesan,
  getAllPesan,
  deletePesan,
} = require('../controllers/pesan_controller');

router.post('/', createPesan);
router.get('/', getAllPesan);
router.delete('/:id', deletePesan);

module.exports = router;
