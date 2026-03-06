import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        name: {
            type: String,
            required: [true, 'Loyiha nomi kiritish shart'],
            trim: true,
            maxlength: [100, "Loyiha nomi 100 ta belgidan oshmasligi kerak"],
        },
        description: {
            type: String,
            trim: true,
            maxlength: [500, "Tavsif 500 ta belgidan oshmasligi kerak"],
            default: '',
        },
        content: {
            type: String,
            default: '',
        },
        result: {
            type: String,
            default: '',
        },
        status: {
            type: String,
            enum: ['draft', 'active', 'completed'],
            default: 'draft',
        },
        pinned: {
            type: Boolean,
            default: false,
        },
        creditsUsed: {
            type: Number,
            default: 5,
        },
        versions: [
            {
                content: String,
                result: String,
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    {
        timestamps: true,
    }
);

const Project = mongoose.model('Project', projectSchema);
export default Project;
