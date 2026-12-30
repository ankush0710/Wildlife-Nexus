import mongoose from "mongoose";

const programSchema = new mongoose.Schema({
    programName: {
        type: String,
        required: true,
        trim: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    },
    govermentAgency: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    objectiveAndGoals: {
        type: String,
        required: true,
        trim: true
    },
    yearLaunched: {
        type: Number,
    },
    currentStatus: {
        type: String,
        required: true,
        trim: true
    },
    funding: {
        type: mongoose.Schema.Types.Decimal128,
        required: true,
        get: (v) => v ? v.toString() : v            // it converts Decimal128 to string
    },
    duration: {
        type: String,
        required: true,
        trim: true
    },
    targetSpecies: {
        type: String,
        required: true,
        trim: true
    }

}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
        }
    }
});

export const Program = mongoose.model("Program", programSchema);
