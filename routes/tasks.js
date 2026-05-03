const express = require('express');
const { createTask, getTasks, updateTask } = require('../controllers/taskController');
const auth = require('../middleware/auth');
const { requireAdmin } = require('../middleware/authRole');
const router = express.Router();

router.use(auth);
router.post('/', requireAdmin, createTask);
router.get('/', getTasks);
router.patch('/:id', updateTask);

module.exports = router;