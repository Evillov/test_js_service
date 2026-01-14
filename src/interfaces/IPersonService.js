/**
 * Интерфейс сервиса для работы с персонами
 * @interface IPersonService
 */
class IPersonService {
  /**
   * Получает данные о персоне
   * @returns {Promise<Object>} - Данные о персоне
   */
  async getPerson() {
    throw new Error('Метод getPerson должен быть реализован');
  }
}

module.exports = IPersonService;