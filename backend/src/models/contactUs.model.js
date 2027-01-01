import mongoose from 'mongoose';

const contactUsSchema = new mongoose.Schema({
    firstName: {
        type: String,
        trim: true
    },
    lastName: {
        type: String,
        trim: true
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    contactNumber: {
        type: [String],
        required: true,
        validate: {
            validator: (arr) => Array.isArray(arr) && arr.length >= 1 && /^\d{10}$/.test(arr[0]),
            message: "Contact number must be 10 digits"
        },
    },
    message: {
        type: String,
    },
    terms: {
        type: Boolean,
        required: true,
        validate: {
            validator: (v) => v === true,
            message: "Terms and conditions must be accepted"
        },

    }
}, {
    timestamps: true,
    toJSON: {
        virtuals: true,
        versionKey: false,
        transforms: (_, ret) => {
            ret.id = ret._id.toString();
            delete ret._id
        }
    }
})

export const ContactUs = mongoose.model("ContactUs", contactUsSchema);