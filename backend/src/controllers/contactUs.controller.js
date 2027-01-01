import { ContactUs } from '../models/contactUs.model.js';

// asynchrnous function to handle contact form 
export const submitContactDetails = async (req, res, next) => {
    try {
        const firstName = req.body.firstName?.trim() || "";
        const lastName = req.body.lastName?.trim() || "";
        const name = (req.body.name?.trim() || `${firstName} ${lastName}`).trim();
        const terms = req.body.terms === true || req.body.terms === "true";

        const userDetails = await ContactUs.create({
            firstName,
            lastName,
            name,
            contactNumber: req.body.contactNumber,
            email: req.body.email.trim(),
            message: req.body.message,
            terms
        });

        return res.status(201).json({ success: true, message: `${name}, thanks for contact us. Our team will reach you within 24 hrs`, userDetails })

    } catch (error) {
        res.status(501).json({ message: "Internal Server error" });
        next(error);
    }
}