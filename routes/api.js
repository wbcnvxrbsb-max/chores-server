const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const kidsController = require('../controllers/kidsController');
const choresController = require('../controllers/choresController');

// Authentication routes
router.post('/auth/login', authController.login);
router.post('/auth/logout', authController.logout);

// Kids routes
router.get('/kids', kidsController.getAllKids);
router.get('/kids/:id', kidsController.getKid);
router.put('/kids/:id', kidsController.updateKid);
router.put('/kids/:id/avatar', kidsController.updateAvatar);

// Chores routes
router.get('/chores', choresController.getAllChores);
router.get('/chores/:id', choresController.getChore);
router.put('/chores/:id/complete', choresController.markComplete);
router.put('/chores/:id', choresController.updateChore);

// Completion routes
router.get('/completions', choresController.getAllCompletions);
router.get('/completions/week', choresController.getWeekCompletions);
router.get('/completions/archive', choresController.getArchiveCompletions);

module.exports = router;
