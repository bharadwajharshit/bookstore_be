import { Router } from 'express';
import controllers from '../controllers/index.js';
import validations from '../validations/index.js';

const router = Router();
const { accountController } = controllers;

const {
  accountValidations,
} = validations;

router.post(
  '/auth/login',
  accountValidations.userAccountLoginValidation,
  accountController.userLogin
);

router.post(
  '/auth/register',
  accountValidations.userAccountSignupValidation,
  accountController.userRegister
);


export default router;
