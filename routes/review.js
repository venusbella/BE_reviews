'use strict'

let express = require('express');
let router = express.Router();
let reviewController = require('../controllers/review');
let auth = require('../helpers/auth');


router.post('/api/review', auth.validateToken, reviewController.createReview);
router.get('/api/reviews', auth.validateToken, reviewController.getReviews);
router.get('/api/review/:id', auth.validateToken, reviewController.getOneReview);
router.put('/api/review/update/:id', auth.validateToken, reviewController.updateReview);
router.delete('/api/review/delete/:id', auth.validateToken, reviewController.deleteReview);

module.exports = router;