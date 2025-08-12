import { Router } from "express";
import { getGadgets, update } from "../controllers/gadgetsController.js";

const router = Router();

router.get('/',getGadgets );
router.patch('/:id', update);


export default router;