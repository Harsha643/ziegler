const express = require('express');
const router = express.Router();
const auth=require('../middleware/auth');

const controller=require('../controllers/user');

router.post('/', controller.registerUser);
router.post('/user', controller.loginUser);
router.get('/users',auth, (req, res) => {
    res.send('User route');
});

module.exports = router;

