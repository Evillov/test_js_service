const express = require('express');
const logger = require('./utils/logger');

// Инициализация зависимостей
const ConfigService = require('../services/ConfigService');
const HttpClient = require('../services/HttpClient');
const PersonService = require('../services/PersonService');

class App {
  constructor() {
    this.app = express();
    this.config = new ConfigService();
    this.httpClient = new HttpClient(this.config);
    this.personService = new PersonService(this.httpClient, this.config);
    this.port = this.config.get('port');
    
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    this.app.use(express.json());
    this.app.use((req, res, next) => {
      logger.info(`${req.method} ${req.path}`);
      next();
    });
  }

  setupRoutes() {
    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString(),
        service: 'person-service'
      });
    });

    // Основной endpoint для получения данных о персоне
    this.app.get('/api/person', async (req, res, next) => {
      try {
        const personData = await this.personService.getPerson();
        res.status(200).json({
          success: true,
          data: personData,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        next(error);
      }
    });

    // Endpoint с кэшированием (пример)
    this.app.get('/api/person/cached', async (req, res, next) => {
      try {
        // Здесь можно добавить логику кэширования
        const personData = await this.personService.getPerson();
        res.status(200).json({
          success: true,
          data: personData,
          cached: false,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        next(error);
      }
    });
  }

  setupErrorHandling() {
    // Обработка 404
    this.app.use((req, res) => {
      res.status(404).json({
        success: false,
        error: 'Ресурс не найден'
      });
    });

    // Обработка ошибок
    this.app.use((error, req, res, next) => {
      logger.error('Ошибка приложения', {
        error: error.message,
        stack: error.stack,
        path: req.path
      });

      res.status(500).json({
        success: false,
        error: 'Внутренняя ошибка сервера',
        message: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    });
  }

  start() {
    this.server = this.app.listen(this.port, () => {
      logger.info(`Сервис запущен на порту ${this.port}`);
      logger.info(`URL для получения данных: ${this.config.get('personUrl')}`);
    });

    // Обработка graceful shutdown
    process.on('SIGTERM', () => this.shutdown());
    process.on('SIGINT', () => this.shutdown());
  }

  shutdown() {
    logger.info('Завершение работы сервиса...');
    this.server.close(() => {
      logger.info('Сервис остановлен');
      process.exit(0);
    });
  }
}

// Запуск приложения
if (require.main === module) {
  const app = new App();
  app.start();
}

module.exports = App;