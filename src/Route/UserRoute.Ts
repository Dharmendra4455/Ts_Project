import { Router } from "express";
import { createUser, deleteUser, getallUser, updateUser } from "../Controllers/UserControlller";

const router = Router();

router.get("/read",getallUser)
router.post("/create",createUser)
router.put("/update/:id",updateUser)
router.delete("/delete/:id",deleteUser)

export default router;
