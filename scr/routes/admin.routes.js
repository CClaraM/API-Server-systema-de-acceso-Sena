import express from 'express';
import { AdminController } from '../controllers/admin.controller.js';

const router = express.Router();

router.post("/create-tst", AdminController.createTst);

export default router;
