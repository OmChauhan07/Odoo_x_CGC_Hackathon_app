// server/routes/tickets.js
const express = require('express');
const router = express.Router();
const {
  getTickets,
  getTicketById,
  createTicket,
  updateTicket,
  getAllTickets, // 1. Import the new controller function
} = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/authorize'); // 2. Import the new authorize middleware

// Route for a user to get their own tickets or create a new one
// Path: /api/tickets/
router.route('/')
  .get(protect, getTickets)
  .post(protect, createTicket);

// 3. Add the new route for admins only (MUST come before /:id route)
// Path: /api/tickets/all
router.get(
  '/all',
  protect, // First, check if they are logged in
  authorize('Admin'), // Only Admin users can access all tickets
  getAllTickets
);

// Route for getting or updating a single ticket by ID
// Path: /api/tickets/:id
router.route('/:id')
  .get(protect, getTicketById)
  .put(protect, updateTicket);

module.exports = router;