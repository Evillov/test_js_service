const axios = require('axios');
const IHttpClient = require('../interfaces/IHttpClient');
const logger = require('../utils/logger');

/**
 * Реализация HTTP клиента на основе axios
 * @implements {IHttpClient}
 */
class HttpClient extends IHttpClient {
  constructor(config) {
    super();
    this.config = config;
    this.client = axios.create({
      timeout: config.get('timeout'),
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'PersonService/1.0'
      }
    });
  }

  async get(url, headers = {}) {
    try {
      logger.info(`Выполнение GET запроса к ${url}`);
      
      const response = await this.client.get(url, { headers });
      
      logger.info(`GET запрос к ${url} успешен`, {
        status: response.status,
        dataSize: JSON.stringify(response.data).length
      });
      
      return {
        status: response.status,
        data: response.data,
        headers: response.headers
      };
    } catch (error) {
      logger.error(`Ошибка GET запроса к ${url}`, {
        error: error.message,
        code: error.code
      });
      
      throw new Error(`HTTP ошибка: ${error.message}`);
    }
  }
}

module.exports = HttpClient;