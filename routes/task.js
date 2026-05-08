import express from 'express';

import { getTasks, createTask, deleteTask, markTask } from "../controllers/taskcontroller.js";

const router = express.Router();

router.get('/Tasks', getTasks);
router.post('/Create', createTask);
router.delete('/Delete', deleteTask);
router.patch('/MarkCompleted', markTask);

export default router;