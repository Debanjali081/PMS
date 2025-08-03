const jwt = require('jsonwebtoken');
const userDAO = require('../dao/userDao');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '2h' }
  );
};

const registerUser = async ({ name, email, password, role }) => {
  const existing = await userDAO.findByEmail(email);
  if (existing) throw new Error('Email already registered');
  const newUser = await userDAO.createUser({ name, email, password, role });
  const token = generateToken(newUser);
  return { user: newUser, token };
};

const loginUser = async ({ email, password }) => {
  const user = await userDAO.findByEmail(email);
  if (!user || !(await user.comparePassword(password))) {
    throw new Error('Invalid credentials');
  }
  const token = generateToken(user);
  return { user, token };
};

module.exports = {
  registerUser,
  loginUser,
};
