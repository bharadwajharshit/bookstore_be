import dotenv from 'dotenv';

dotenv.config();

export default {

  /**
   * Get environment variable value
   * @param {string} envVar
   * @returns {any}
   */
  getEnv(envVar) {
    const envValue = process.env[envVar];
    if (envValue) {
      return envValue;
    }
    return null;
  },


};
