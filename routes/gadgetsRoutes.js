import { Router } from "express";
import { getGadgets, update } from "../controllers/gadgetsController.js";

const router = Router();

router.get('/',getGadgets );
router.patch('/', update);


export default router;