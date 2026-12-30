import express, { Router } from 'express';
import { getAllWildlife } from '../controllers/wildlife.controller.js';

export const wildlifeRouter = express(Router());

// route to get all the animal details
wildlifeRouter.get('/wildlife', getAllWildlife);