// wildlife schema for storing data into the wildlife collection
import mongoose from 'mongoose';

const wildlifeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    species: {
        type: String,
        required: true,
        trim: true
    },
    habitat: {
        type: String,
        required: true,
        trim: true
    },
    diet: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        required: true,
        enum: ["Endangered", "Critically Endangered", "Vulnerable", "Least Concern", "Near Threatened"]
    },
    lifespan: {
        type: Number,
        required: true,
        min: 1
    },
    weight: {
        type: Number,
        required: true,
    },
    height: {
        type: Number,
    },
    speed: {
        type: Number,
    },
    imageUrl: {
        type: String,
        trim: true
    },
    imagePublicId: {
        type: String,
        trim: true
    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id
        }
    }
});

export const Wildlife = new mongoose.model("Wildlife", wildlifeSchema);