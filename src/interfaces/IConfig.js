/**
 * Интерфейс конфигурации
 * @interface IConfig
 */
class IConfig {
  /**
   * Получает значение конфигурации
   * @param {string} key - Ключ конфигурации
   * @returns {string|number|boolean|Object} - Значение конфигурации
   */
  get(key) {
    throw new Error('Метод get должен быть реализован');
  }
}

module.exports = IConfig;