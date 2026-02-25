const router = require('express').Router();
const controller = require('../controllers/notification.controller');

router.get('/run', controller.runNotifications);

module.exports = router;