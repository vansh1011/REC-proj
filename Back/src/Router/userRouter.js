import { Router } from "express";
import { sign_in } from "../controller/user_controller.js";
import { sign_up } from "../controller/user_controller.js";
import { addToHistory } from "../controller/user_controller.js";
import { getUserHistory } from "../controller/user_controller.js";

const router = Router();

router.route("/sign_in").post(sign_in);
router.route("/sign_up").post(sign_up);
router.route("/add_to_activity").post(addToHistory)
router.route("/get_all_activity").get(getUserHistory)


export default router