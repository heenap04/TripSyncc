const validateRegistration = (req, res, next) => {
  const { name, email, phone, password, confirmPassword } = req.body;

  const errors = [];

  // Basic field validation
  if (!name || !email || !phone || !password || !confirmPassword) {
    errors.push('All fields are required (name, email, phone, password, confirmPassword)');
  }

  // Name validation
  if (name && name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long');
  }

  // Email format validation
  if (email) {
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      errors.push('Please enter a valid email address');
    }
  }

  // Phone number validation (exactly 10 digits)
  if (phone) {
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone)) {
      errors.push('Phone number must be exactly 10 digits');
    }
  }

  // Password validation
  if (password) {
    if (password.length < 6) {
      errors.push('Password must be at least 6 characters long');
    }
  }

  // Password confirmation validation
  if (password && confirmPassword && password !== confirmPassword) {
    errors.push('Password and confirm password do not match');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next();
};

const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  const errors = [];

  if (!email || !password) {
    errors.push('Email and password are required');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: errors.join(', ')
    });
  }

  next();
};

module.exports = {
  validateRegistration,
  validateLogin
}; 