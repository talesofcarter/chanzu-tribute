import express, { Router } from "express";
import { list, submit } from "../controllers/condolence.controller.js";

export const condolenceRoutes = Router();
condolenceRoutes.get("/", list);
condolenceRoutes.post("/", express.json({ limit: "4kb" }), submit);
