import { Router } from "express";
import { addToCart, getCart, RemoveFromCart, updateCartItem } from "../controllers/cartController.js";

const router = Router();


router.get('/', getCart);
router.post('/', addToCart);
router.delete('/:id', RemoveFromCart);
router.patch('/:id',updateCartItem);

export default router