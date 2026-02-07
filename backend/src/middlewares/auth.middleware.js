import jwt from 'jsonwebtoken';

//verify token
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // tidak ada authorization header
  if (!authHeader) {
    return res.status(401).json({ message: 'Token tidak ada' });
  }

  // Format : Bearer TOKEN
  const token = authHeader.split(' ')[1];

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);

    //simpan data user ke request
     /*
      req.user = {
        id: 1,
        role: 'admin',
        iat: ...,
        exp: ...
      }
    */

    next();
  } catch {
    res.status(401).json({ message: 'Token tidak valid' });
  }
};

//Admin only
export const isAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Akses admin saja' });
  }
  next();
};

export const verifyTokenOptional = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    // guest
    req.user = null;
    return next();
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    req.user = null;
    next();
  }
};
