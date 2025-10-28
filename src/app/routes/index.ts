
import { GlobalProfileRoutes } from "@modules/global Profile/global.route";
import express from "express";
const router = express.Router();

const moduleRoutes = [
  // ... routes
  {
    path: "/profile",
    route: GlobalProfileRoutes,
  }
];

moduleRoutes.forEach(route => router.use(route.path, route.route));
export default router;
