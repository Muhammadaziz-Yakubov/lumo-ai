import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Ism kiritish shart'],
            trim: true,
            maxlength: [50, "Ism 50 ta belgidan oshmasligi kerak"],
        },
        username: {
            type: String,
            unique: true,
            trim: true,
            lowercase: true,
            sparse: true,
        },
        email: {
            type: String,
            required: [true, 'Email kiritish shart'],
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "To'g'ri email kiriting"],
        },
        password: {
            type: String,
            required: [true, 'Parol kiritish shart'],
            minlength: [6, "Parol kamida 6 ta belgidan iborat bo'lishi kerak"],
            select: false,
        },
        role: {
            type: String,
            enum: ['user', 'admin'],
            default: 'user',
        },
        avatar: {
            type: String,
            default: '',
        },
        plan: {
            type: String,
            enum: ['free', 'pro', 'business'],
            default: 'free',
        },
        credits: {
            type: Number,
            default: 100,
        },
        totalCreditsUsed: {
            type: Number,
            default: 0,
        },
        referralCode: {
            type: String,
            unique: true,
        },
        referredBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        },
        referralCount: {
            type: Number,
            default: 0,
        },
        googleId: {
            type: String,
            unique: true,
            sparse: true,
        },
        githubId: {
            type: String,
            unique: true,
            sparse: true,
        },
    },
    {
        timestamps: true,
    }
);

// Referral code yaratish
userSchema.pre('save', async function (next) {
    // Referral code
    if (!this.referralCode) {
        this.referralCode = this.name.toLowerCase().replace(/\s+/g, '') + '_' + Math.random().toString(36).substring(2, 8);
    }

    // Parolni hash qilish
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Parolni solishtirish
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const User = mongoose.model('User', userSchema);
export default User;
