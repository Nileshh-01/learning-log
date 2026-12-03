import { Router } from "express";

const router = Router()

router.post("/",createUser)
router.get("/",getUsers)

router.get("/:id",getUser)
router.put("/:id",updateUser)
router.delete("/:id",deleteUser)
