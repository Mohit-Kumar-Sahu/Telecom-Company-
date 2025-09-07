const User = require('../models/User');

const getAllDashboardData = async (req, res) => {
    const userId = req.userId;
    if (!userId) {
        return res.status(401).json({ success: false, message: 'User not authenticated.' });
    }
    try {
        const [user, recharges, devices, rewards, supportTickets] = await Promise.all([
            User.findById(userId),
            User.getRechargeHistory(userId),
            User.getDevices(userId),
            User.getRewards(userId),
            User.getSupportTickets(userId)
        ]);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }
        const { password, ...userWithoutPassword } = user;
        res.status(200).json({
            success: true,
            user: userWithoutPassword,
            recharges: recharges,
            devices: devices,
            rewards: rewards,
            supportTickets: supportTickets
        });
    } catch (error) {
        console.error('Consolidated dashboard data fetch error:', error.message);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};

module.exports = {
    getAllDashboardData
};