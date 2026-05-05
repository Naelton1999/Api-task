import { Router } from "express";
import { Listtaskcontroller } from "../modules/tasks/listtasks/Listtaskcontroller";

const Listtaskrouter = Router();

const listtaskcontroller = new Listtaskcontroller()

Listtaskrouter.get("/", listtaskcontroller.handle)

export {Listtaskrouter};