import express, { Router } from 'express';
import { getAllProgram, getProgramById, deleteProgramById } from '../controllers/program.controller.js';

export const programRouter = express(Router());

//route for get the all programs
programRouter.get('/program', getAllProgram);

//route for get the all programs by id
programRouter.get('/program/:id', getProgramById);

//route for get the all programs
programRouter.delete('/program/:id', deleteProgramById);
