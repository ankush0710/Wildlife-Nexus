import mongoose from 'mongoose';

const joinTeamSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    contactNumber: {
        type: Number,
        required: true
    },
    alternateNumber: {
        type: Number,
    },
    email: {
        type: String,
        required: true
    },
    country: {
        type: String,
        required: true,
        trim: true
    },
    message: {
        type: String,
        trim: true
    },
    terms: {
        type: Boolean,
        required: true,
        validate: {
            validator: (v) => v === true,
            message: "Terms and conditions must be accepted"
        }
    }

}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transform: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id;
        },
    },
});

export const JoinTeam = mongoose.model('JoinTeam', joinTeamSchema);