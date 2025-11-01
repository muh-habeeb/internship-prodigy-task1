import { Router } from "express";
const router = Router();
import {
  createUser,
  deleteUser,
  getUser,
  getAllUsers,
  updateUser,
} from "../controller/user.controller.js";
router.route("/").get(getAllUsers).post(createUser);
router.route("/:id").get(getUser).put(updateUser).delete(deleteUser);

export default router;
