import User from '../models/User.js';

// Seed a default admin account on first server start
const seedAdmin = async () => {
  try {
    const adminExists = await User.findOne({ role: 'admin' });

    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@smartshop.com',
        phone: '0000000000',
        password: 'admin123',
        role: 'admin',
        isApproved: true,
      });
      console.log('Default admin account created (admin@smartshop.com / admin123)');
    }
  } catch (error) {
    console.error('Error seeding admin:', error.message);
  }
};

export default seedAdmin;
