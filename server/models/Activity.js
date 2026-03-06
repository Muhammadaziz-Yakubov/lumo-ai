import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            index: true,
        },
        type: {
            type: String,
            enum: [
                'project_created',
                'project_updated',
                'project_deleted',
                'project_pinned',
                'project_unpinned',
                'profile_updated',
                'password_changed',
                'plan_upgraded',
                'credits_used',
                'referral_bonus',
                'account_created',
            ],
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        metadata: {
            projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
            projectName: String,
            oldValue: String,
            newValue: String,
            creditsAmount: Number,
        },
    },
    {
        timestamps: true,
    }
);

// 90 kundan eski loglarni avtomatik o'chirish
activitySchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;
