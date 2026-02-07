import express from 'express';
import {
  getMyProfile,
  updateMyProfile,
  deleteMyAccount,
  getAllUsers,
  getUserByAdmin,
  updateUserByAdmin,
  deleteUserByAdmin
} from '../controllers/user.controller.js';

import { verifyToken } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/isAdmin.middleware.js';

const router = express.Router();

// USER
// get user
router.get('/me', verifyToken, getMyProfile);
// edit user (wajib taruh name di postman (bisa edit email dan password juga di controler))
router.put('/me', verifyToken, updateMyProfile);
//delete (delete akun user)
router.delete('/me', verifyToken, deleteMyAccount);

// ADMIN
// get all users
router.get('/', verifyToken, isAdmin, getAllUsers);
//get single user
router.get('/:id', verifyToken, isAdmin, getUserByAdmin);
// update data user (name, email,role di postman)
router.put('/:id', verifyToken, isAdmin, updateUserByAdmin);  
//delete user by admin
router.delete('/:id', verifyToken, isAdmin, deleteUserByAdmin);

export default router;
