import { Router } from 'express';
import controllers from '../controllers/index.js';
import middlewares from '../middlewares/index.js';
import validations from '../validations/index.js';

const router = Router();
const { bookController } = controllers;
const {
    authMiddleware,
} = middlewares;

const {
    bookValidations,
} = validations;

router.get('/books', bookController.getBookList);
router.get('/books/:book_id', bookController.getBookDetails);


router.post('/cart',
    authMiddleware,
    bookValidations.addCartValidation,
    bookController.addCart);

router.get('/cart',
    authMiddleware,
    bookController.getCartList);

router.delete('/cart/:book_id',
    authMiddleware,
    bookController.deleteBookFromCart);

router.get('/cart',
    authMiddleware,
    bookController.getCartList);

router.get('/get_total_price',
    authMiddleware,
    bookController.getTotalPrice);

router.post('/orders',
    authMiddleware,
    bookValidations.addOrderValidation,
    bookController.addOrder);

router.get('/orders',
    authMiddleware,
    bookController.getOrderHistory);

router.get('/orders/:id',
    authMiddleware,
    bookController.getOrderDetails);


export default router;
