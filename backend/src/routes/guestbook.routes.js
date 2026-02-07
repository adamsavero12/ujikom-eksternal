import express from 'express';
import {
    createMessage,
    getMessages,
    getMessageById,
    updateStatus,
    deleteMessage,
    getAllMessagesWithStatus,
    getMessagesByStatus,
    getStatusById,
    approveMessage,
    rejectMessage,
    verifyApprovalToken,
    getPublicStats
} from '../controllers/guestbook.controller.js';

import { verifyToken, verifyTokenOptional, isAdmin } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Public routes for frontend
router.get('/public-stats', getPublicStats);

// Create message — bisa guest atau user login
router.post('/', verifyTokenOptional, createMessage);

// Admin only: Get status and management
router.get('/status', verifyToken, isAdmin, getAllMessagesWithStatus);
router.get('/status/:status', verifyToken, isAdmin, getMessagesByStatus);
router.get('/:id/status', verifyToken, isAdmin, getStatusById);
router.patch('/:id/status', verifyToken, isAdmin, updateStatus);

// User/Admin: Get messages
router.get('/', verifyToken, getMessages);
router.get('/:id', verifyToken, getMessageById);
router.delete('/:id', verifyToken, deleteMessage);

// Approval links
router.get('/verify-token/:token', verifyApprovalToken);
router.get('/approve/:token', approveMessage);
router.get('/reject/:token', rejectMessage);

export default router;