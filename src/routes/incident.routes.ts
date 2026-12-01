import { Router } from 'express';
import * as controller from '../controllers/incident.controller.js'

const router = Router();

router.get('/', controller.getAll );
router.get("/:id", controller.getById);
router.post("/", controller.create);

export default router;