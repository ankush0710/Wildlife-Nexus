import express, { Router } from 'express'
import { submitJoinTeam } from "../controllers/joinTeam.controller.js";

export const joinTeamRouter = express(Router());

//route for submit the user details for joining the team of wildlife
joinTeamRouter.post('/joinTeam', submitJoinTeam);