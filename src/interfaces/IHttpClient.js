/**
 * Интерфейс HTTP клиента
 * @interface IHttpClient
 */
class IHttpClient {
  /**
   * Выполняет GET запрос
   * @param {string} url - URL для запроса
   * @param {Object} [headers] - Заголовки запроса
   * @returns {Promise<Object>} - Ответ от сервера
   */
  async get(url, headers = {}) {
    throw new Error('Метод get должен быть реализован');
  }
}

module.exports = IHttpClient;