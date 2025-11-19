import { Schema, model, models } from 'mongoose';

// Define the User schema
const userSchema = new Schema(
    {
        email: {
            type: String,
            unique: [true, 'Email already exists'], //show message if not unique
            required: [true, 'Email is required'],
        },
        username: {
            type: String,
            unique: [true, 'Username is required'],
        },
        image: {
            type: String,
        },
        bookmarks: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Property',
            },
        ],
    },
    { timestamps: true }
);

// Create or retrieve the User model
const User = models.User || model('User', userSchema);

export default User;
