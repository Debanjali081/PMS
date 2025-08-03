// utils/createDefaultAdmin.js
const { createUser, findByEmail } = require('../dao/userDao');

const createDefaultAdmin = async () => {
  const existingAdmin = await findByEmail('admin@example.com');
  if (!existingAdmin) {
    await createUser({
      name: 'Default Admin',
      email: 'admin@example.com',
      password: 'admin123', // make sure bcrypt hashes it correctly
      role: 'admin',
    });
    console.log('✅ Default admin created');
  } else {
    console.log('ℹ️ Default admin already exists');
  }
};

module.exports = { createDefaultAdmin };
