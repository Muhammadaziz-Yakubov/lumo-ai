import jwt from 'jsonwebtoken';
import { OAuth2Client } from 'google-auth-library';
import User from '../models/User.js';
import Activity from '../models/Activity.js';
import Project from '../models/Project.js';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

const userResponse = (user) => ({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    plan: user.plan,
    credits: user.credits,
    totalCreditsUsed: user.totalCreditsUsed,
    referralCode: user.referralCode,
    referralCount: user.referralCount,
    createdAt: user.createdAt,
});

// POST /api/auth/register
export const register = async (req, res) => {
    try {
        const { name, email, password, referralCode } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "Barcha maydonlarni to'ldiring" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Bu email allaqachon ro'yxatdan o'tgan" });
        }

        const userData = { name, email, password };

        // Referral tekshirish
        if (referralCode) {
            const referrer = await User.findOne({ referralCode });
            if (referrer) {
                userData.referredBy = referrer._id;
                referrer.credits += 50;
                referrer.referralCount += 1;
                await referrer.save();
                await Activity.create({
                    userId: referrer._id,
                    type: 'referral_bonus',
                    description: `${name} taklif orqali qo'shildi. +50 kredit`,
                    metadata: { creditsAmount: 50 },
                });
            }
        }

        const user = await User.create(userData);

        await Activity.create({
            userId: user._id,
            type: 'account_created',
            description: "Hisob yaratildi",
        });

        const token = generateToken(user._id);
        res.status(201).json({ token, user: userResponse(user) });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// POST /api/auth/login
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email va parolni kiriting" });
        }

        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ message: "Email yoki parol noto'g'ri" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Email yoki parol noto'g'ri" });
        }

        const token = generateToken(user._id);
        res.json({ token, user: userResponse(user) });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// POST /api/auth/admin-login
export const adminLogin = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username va parolni kiriting" });
        }

        const user = await User.findOne({
            $or: [{ username: username.toLowerCase() }, { email: username.toLowerCase() }]
        }).select('+password');

        if (!user) {
            return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: "Sizda admin huquqi yo'q" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Login yoki parol noto'g'ri" });
        }

        const token = generateToken(user._id);
        res.json({ token, user: userResponse(user) });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// POST /api/auth/google
export const googleLogin = async (req, res) => {
    try {
        const { credential, access_token } = req.body;
        let userData;

        if (credential) {
            // ID Token verification (from GoogleLogin component)
            const ticket = await client.verifyIdToken({
                idToken: credential,
                audience: process.env.GOOGLE_CLIENT_ID
            });
            const payload = ticket.getPayload();
            userData = {
                name: payload.name,
                email: payload.email,
                avatar: payload.picture,
                googleId: payload.sub
            };
        } else if (access_token) {
            // Access Token verification (from custom button useGoogleLogin)
            const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${access_token}` }
            });
            const data = await response.json();
            if (!data.email) {
                return res.status(400).json({ message: "Google orqali ma'lumotlarni olib bo'lmadi" });
            }
            userData = {
                name: data.name,
                email: data.email,
                avatar: data.picture,
                googleId: data.sub
            };
        } else {
            return res.status(400).json({ message: "Token kiritilmadi" });
        }

        const { name, email, avatar, googleId } = userData;
        let user = await User.findOne({ email });

        if (user) {
            if (!user.googleId) {
                user.googleId = googleId;
                if (!user.avatar) user.avatar = avatar;
                await user.save();
            }
        } else {
            user = await User.create({
                name,
                email,
                googleId,
                avatar: avatar,
                password: Math.random().toString(36).slice(-10),
            });

            await Activity.create({
                userId: user._id,
                type: 'account_created',
                description: "Google orqali hisob yaratildi",
            });
        }

        const token = generateToken(user._id);
        res.json({ token, user: userResponse(user) });
    } catch (error) {
        console.error('Google Auth Error:', error);
        res.status(500).json({ message: 'Google autentifikatsiyasida xatolik', error: error.message });
    }
};

// POST /api/auth/github
export const githubLogin = async (req, res) => {
    try {
        const { code } = req.body;

        // 1. Exchange code for access token
        const tokenResponse = await fetch('https://github.com/login/oauth/access_token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                client_id: process.env.GITHUB_CLIENT_ID,
                client_secret: process.env.GITHUB_CLIENT_SECRET,
                code
            })
        });

        const tokenData = await tokenResponse.json();

        if (tokenData.error) {
            return res.status(400).json({ message: "GitHub token olishda xatolik", error: tokenData.error });
        }

        // 2. Get user info from GitHub
        const gUserResponse = await fetch('https://api.github.com/user', {
            headers: {
                Authorization: `Bearer ${tokenData.access_token}`,
                'User-Agent': 'LUMA-AI-App'
            }
        });
        const gUser = await gUserResponse.json();

        // 3. GitHub email ba'zan private bo'lishi mumkin, uni alohida olish kerak
        let email = gUser.email;
        if (!email) {
            const emailResponse = await fetch('https://api.github.com/user/emails', {
                headers: {
                    Authorization: `Bearer ${tokenData.access_token}`,
                    'User-Agent': 'LUMA-AI-App'
                }
            });
            const emails = await emailResponse.json();

            if (Array.isArray(emails)) {
                email = emails.find(e => e.primary && e.verified)?.email || emails[0]?.email;
            } else {
                console.error('GitHub Emails Error:', emails);
            }
        }

        if (!email) {
            return res.status(400).json({ message: "GitHub orqali emailni olib bo'lmadi" });
        }

        let user = await User.findOne({ email });

        if (user) {
            if (!user.githubId) {
                user.githubId = gUser.id.toString();
                if (!user.avatar) user.avatar = gUser.avatar_url;
                await user.save();
            }
        } else {
            user = await User.create({
                name: gUser.name || gUser.login,
                email,
                githubId: gUser.id.toString(),
                avatar: gUser.avatar_url,
                password: Math.random().toString(36).slice(-10),
            });

            await Activity.create({
                userId: user._id,
                type: 'account_created',
                description: "GitHub orqali hisob yaratildi",
            });
        }

        const token = generateToken(user._id);
        res.json({ token, user: userResponse(user) });
    } catch (error) {
        console.error('GitHub Auth Error:', error);
        res.status(500).json({ message: 'GitHub autentifikatsiyasida xatolik', error: error.message });
    }
};

// GET /api/auth/profile
export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        const projectCount = await Project.countDocuments({ userId: user._id });
        const activeProjects = await Project.countDocuments({ userId: user._id, status: { $in: ['active', 'completed'] } });

        res.json({
            user: userResponse(user),
            stats: {
                totalProjects: projectCount,
                activeProjects,
                creditsRemaining: user.credits,
                creditsUsed: user.totalCreditsUsed,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/auth/update-profile
export const updateProfile = async (req, res) => {
    try {
        const { name, avatar } = req.body;
        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        const oldName = user.name;
        user.name = name || user.name;
        if (avatar !== undefined) user.avatar = avatar;
        await user.save();

        if (oldName !== user.name) {
            await Activity.create({
                userId: user._id,
                type: 'profile_updated',
                description: `Ism yangilandi: ${oldName} → ${user.name}`,
                metadata: { oldValue: oldName, newValue: user.name },
            });
        }

        res.json({ user: userResponse(user) });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/auth/update-password
export const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user._id).select('+password');
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) return res.status(400).json({ message: "Joriy parol noto'g'ri" });

        user.password = newPassword;
        await user.save();

        await Activity.create({
            userId: user._id,
            type: 'password_changed',
            description: "Parol yangilandi",
        });

        res.json({ message: 'Parol yangilandi' });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// PUT /api/auth/upgrade-plan
export const upgradePlan = async (req, res) => {
    try {
        const { plan } = req.body;
        const validPlans = ['free', 'pro', 'business'];
        if (!validPlans.includes(plan)) {
            return res.status(400).json({ message: "Noto'g'ri reja" });
        }

        const user = await User.findById(req.user._id);
        if (!user) return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });

        const creditMap = { free: 100, pro: 1000, business: 5000 };
        const oldPlan = user.plan;
        user.plan = plan;
        user.credits = creditMap[plan];
        await user.save();

        await Activity.create({
            userId: user._id,
            type: 'plan_upgraded',
            description: `Reja yangilandi: ${oldPlan} → ${plan}`,
            metadata: { oldValue: oldPlan, newValue: plan },
        });

        res.json({ user: userResponse(user) });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};

// DELETE /api/auth/delete-account
export const deleteAccount = async (req, res) => {
    try {
        await Project.deleteMany({ userId: req.user._id });
        await Activity.deleteMany({ userId: req.user._id });
        await User.findByIdAndDelete(req.user._id);
        res.json({ message: "Hisob o'chirildi" });
    } catch (error) {
        res.status(500).json({ message: 'Server xatoligi', error: error.message });
    }
};
