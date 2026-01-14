const IConfig = require('../interfaces/IConfig');
require('dotenv').config();

/**
 * Сервис конфигурации
 * @implements {IConfig}
 */
class ConfigService extends IConfig {
  constructor() {
    super();
    this.config = {
      port: process.env.PORT || 3000,
      personUrl: process.env.PERSON_URL || 'https://someexample.com/person',
      timeout: parseInt(process.env.HTTP_TIMEOUT) || 5000,
      logLevel: process.env.LOG_LEVEL || 'info',
      maxRetries: parseInt(process.env.MAX_RETRIES) || 3
    };
  }

  get(key) {
    return this.config[key];
  }

  getAll() {
    return { ...this.config };
  }
}

module.exports = ConfigService;