import { JoinTeam } from '../models/joinTeam.model.js'

export const submitJoinTeam = async (req, res, next) => {
    try {
        const { firstName, lastName, contactNumber, alternateNumber, email, country, message } = req.body;
        const terms = req.body.terms || req.body.terms == 'true';
        const isUserPresent = await JoinTeam.findOne({ email });
        if (isUserPresent) {
            res.status(409).json({ success: false, message: "You have already submitted an application" });
        }
        const joinTeamData = await JoinTeam.create({
            firstName,
            lastName,
            contactNumber,
            alternateNumber,
            email,
            country,
            message,
            terms
        });

        return res.status(201).send(`${firstName} ${lastName}, thank you for showing interest in joining our team`).json({ success: true, joinTeamData });

    } catch (error) {
        res.status(501).json({ message: "Internal Server error" });
        next(error);
    }
}