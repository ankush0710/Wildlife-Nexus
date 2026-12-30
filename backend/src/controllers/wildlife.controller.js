import { Wildlife } from '../models/wildlife.model.js'

// get all the wildlife details from the Wildlife model from db 
export const getAllWildlife = async (req, res, next) => {
    try {
        const filter = {}
        if (req.query.name) {
            filter.name = { $regex: req.query.name.trim(), $options: "i" };
        }
        if (req.query.status) {
            filter.status = req.query.status.trim();
        }
        const animals = await Wildlife.find(filter).sort({ name: 1 });
        return res.status(200).json(animals);
    } catch (error) {
        console.error("wildlife controller: ", error);
    }
}