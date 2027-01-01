import express, { Router } from 'express';
import { submitContactDetails } from '../controllers/contactUs.controller.js';

export const contactRouter = express(Router());

// route for submit the contact form
contactRouter.post('/contact-us', submitContactDetails);
