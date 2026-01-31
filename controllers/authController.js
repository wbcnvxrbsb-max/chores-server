const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = (req, res) => {
  const { pin } = req.body;
  
  // Validate PIN
  if (!pin || pin.length !== 4) {
    return res.status(400).json({ error: 'Invalid PIN format' });
  }

  // Check PIN against stored hash
  // (In a real implementation, this would check against database)
  const storedPinHash = process.env.PARENT_PIN_HASH;
  
  bcrypt.compare(pin, storedPinHash, (err, match) => {
    if (err || !match) {
      return res.status(401).json({ error: 'Invalid PIN' });
    }

    // Generate JWT token
    const token = jwt.sign({ role: 'parent' }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  });
};

const logout = (req, res) => {
  // Clear session/token
  res.json({ message: 'Logged out successfully' });
};

module.exports = { login, logout };
