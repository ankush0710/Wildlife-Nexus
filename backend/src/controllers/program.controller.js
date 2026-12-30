import { Program } from "../models/program.model.js";

// asynchronous function to get all the program details from the monogo database 
export const getAllProgram = async (req, res, next) => {
    try {
        const programData = await Program.find().sort({ yearLaunched: -1 });
        return res.status(200).json(programData);
    } catch (error) {
        res.status(404).json({
            messsage: "Program not found"
        })
        next(error);
    }
}

// asynchronous function to get the specific program by program id 
export const getProgramById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const programData = await Program.findById(id);
        if (!programData) {
            return res.status(404).json({ message: "program not found" });
        }
        return res.status(200).json(programData);

    } catch (error) {
        res.status(404).json({ message: "Program id not found" });
        next(error);
    }
}

// asynchronous function to delete the existing program by id by user 
export const deleteProgramById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deletedProgram = await Program.findByIdAndDelete(id);
        if (!deletedProgram) {
            return res.status(404).json({ message: "program not found" });
        }
        return res.status(200).json({ message: "program deleted succesfully", deletedProgram });

    } catch (error) {
        res.status(404).json({ message: "program not deleted" });
        next(error);
    }
}