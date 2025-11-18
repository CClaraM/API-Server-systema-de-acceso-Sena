import jwt from "jsonwebtoken";

const ACCESS_TIME = "15m";
const REFRESH_TIME = "7d";

export const TokenService = {
  signAccessToken(deviceId) {
    return jwt.sign(
      {
        sub: deviceId,
        type: 'access'
      },
      process.env.JWT_SECRET,
      { expiresIn: ACCESS_TIME }
    );
  },

  signRefreshToken(deviceId) {
    return jwt.sign(
      {
        sub: deviceId,
        type: 'refresh'
      },
      process.env.JWT_SECRET,
      { expiresIn: REFRESH_TIME }
    );
  },

  verify(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  }
};
