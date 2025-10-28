import express from 'express';
import { ProfileController } from './globalProfile.controller';
const router = express.Router();

router.get(
  '/admins',
  ProfileController.getAllAdmins
);

// router.post(
//   '/create-admin',
//   UserController.createAdmin
// );

// router.post(
//   '/create-principal',
//   UserController.createPrincipal
// );
// router.post(
//   '/create-partner',
//   UserController.createPartner
// );

export const GlobalProfileRoutes = router;