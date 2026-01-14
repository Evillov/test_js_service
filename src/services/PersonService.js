const IPersonService = require('../interfaces/IPersonService');
const logger = require('../utils/logger');

/**
 * Сервис для работы с данными о персонах
 * @implements {IPersonService}
 */
class PersonService extends IPersonService {
  constructor(httpClient, config) {
    super();
    this.httpClient = httpClient;
    this.config = config;
    this.personUrl = config.get('personUrl');
    this.maxRetries = config.get('maxRetries');
  }

  async getPerson() {
    let lastError;
    
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      try {
        logger.info(`Попытка ${attempt} получить данные о персоне`);
        
        const response = await this.httpClient.get(this.personUrl);
        
        // Валидация ответа
        if (response.status !== 200) {
          throw new Error(`Некорректный статус ответа: ${response.status}`);
        }
        
        if (!response.data || typeof response.data !== 'object') {
          throw new Error('Некорректный формат данных');
        }
        
        logger.info('Данные о персоне успешно получены');
        return this.transformPersonData(response.data);
        
      } catch (error) {
        lastError = error;
        logger.warn(`Попытка ${attempt} не удалась: ${error.message}`);
        
        if (attempt < this.maxRetries) {
          // Экспоненциальная задержка перед повторной попыткой
          const delay = Math.min(1000 * Math.pow(2, attempt - 1), 10000);
          await this.sleep(delay);
        }
      }
    }
    
    logger.error('Все попытки получить данные о персоне провалились');
    throw new Error(`Не удалось получить данные о персоне после ${this.maxRetries} попыток: ${lastError.message}`);
  }

  /**
   * Преобразует данные о персоне в стандартный формат
   * @private
   */
  transformPersonData(data) {
    return {
      id: data.id || data._id,
      name: data.name,
      email: data.email,
      age: data.age,
      address: data.address,
      phone: data.phone,
      timestamp: new Date().toISOString(),
      source: 'someexample.com'
    };
  }

  /**
   * Задержка выполнения
   * @private
   */
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = PersonService;