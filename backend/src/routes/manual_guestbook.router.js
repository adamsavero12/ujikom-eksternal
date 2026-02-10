import express from 'express';
import {
    getManualGuestbook,
    getManualGuestbookById,
    createManualGuestbook,
    updateManualGuestbook,
    deleteManualGuestbook
} from '../controllers/manual_guestbook.controller.js';

const router = express.Router();

router.get('/', getManualGuestbook);
router.get('/:id', getManualGuestbookById);
router.post('/', createManualGuestbook);
router.put('/:id', updateManualGuestbook);
router.delete('/:id', deleteManualGuestbook);

export default router;