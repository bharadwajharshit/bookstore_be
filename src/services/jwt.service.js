import jwt from 'jsonwebtoken';
import config from '../config/index.js';

export default {

  async createToken(payload) {
    return jwt.sign(payload, config.jwtSecret, {
      expiresIn: config.jwtExpireIn,
    });
  },

  verifyToken(token) {
    // console.log("jwt token----", token, "config.jwtSecret---", config.jwtSecret, "config.jwtExpireIn---", config.jwtExpireIn);
    return jwt.verify(token, config.jwtSecret,
      {
        expiresIn: config.jwtExpireIn,
      }
    );
  },
  
  decodeToken(token) {
    return jwt.decode(token, {
      complete: true,
    });
  },

};
