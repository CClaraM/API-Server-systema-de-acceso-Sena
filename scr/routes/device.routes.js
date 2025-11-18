import express from 'express';
import { DeviceController } from '../controllers/device.controller.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post("/enroll", DeviceController.enroll);
router.get("/ping", authMiddleware, DeviceController.ping);

export default router;
