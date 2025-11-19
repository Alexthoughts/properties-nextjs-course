import { Schema, model, models } from 'mongoose';

const propertySchema = new Schema(
    {
        owner: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        name: {
            type: String,
            required: true,
        },
        type: {
            type: String,
            required: true,
        },
        description: {
            type: String,
        },
        location: {
            street: String,
            city: String,
            state: String,
            zipcode: String,
        },
        beds: {
            type: Number,
            required: true,
        },
        baths: {
            type: Number,
            required: true,
        },
        squareFeet: {
            type: Number,
            required: true,
        },
        amentities: [{ type: String }],
        rates: {
            nightly: Number,
            weekly: Number,
            monthly: Number,
        },
        sellerInfo: {
            name: String,
            email: String,
            phone: String,
        },
        images: [{ type: String }],
        is_featured: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Property = models.Property || model('Property', propertySchema);

export default Property;
