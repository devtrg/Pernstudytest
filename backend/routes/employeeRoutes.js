import express, { Router } from "express"
import { getEmployee, getAllEmployee, updateEmployee, createEmployee, deleteAllEmployee } from "../controllers/employeeControllers.js"

const router = express.Router()


router.post("/", createEmployee);
router.get("/", getAllEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteAllEmployee);
router.get("/:id", getEmployee);

export default router;