import express from "express";
import 'reflect-metadata';
import { Createusersrouter } from "./routes/createuser.route"
import { Listuserrouter } from "./routes/listuser.router";
import { Deleteuserrouter } from "./routes/deleteuser.router";
import { Createtaskrouter } from "./routes/createtask.router";
import { Updatetaskrouter } from "./routes/updatetask.router";
import { Listtaskrouter } from "./routes/listtask.router";
import { errorMiddleware } from "./middlewares/error/middlewares";
import { AuthRoutes } from "./routes/auth.router";

const app= express();
app.use(express.json());

app.use('/createuser', Createusersrouter);
app.use('/listuser', Listuserrouter);
app.use('/deleteuser', Deleteuserrouter);
app.use('/createtask', Createtaskrouter);
app.use('/updatetask', Updatetaskrouter);
app.use('/listtask', Listtaskrouter);
app.use('/auth', AuthRoutes)

app.use(errorMiddleware);

app.listen(3333, ()=> {console.log('oi')})

