const { LoggerConfig } = require('../config');

class CrudRepository {
  constructor(model) {
    this.model = model;
  }

  async create(data) {
    const response = await this.model.create(data);
    return response;
  }

  async get(id) {
    try {
      return await this.model.findByPk(id);
    } catch (error) {
      LoggerConfig.error(`Error in CrudRepository : get`);
      throw error;
    }
  }

  async getAll() {
    try {
      return await this.model.findAll();
    } catch (error) {
      LoggerConfig.error(`Error in CrudRepository : getAll`);
      throw error;
    }
  }

  async update(id, data) {
    try {
      return await this.model.update(data, {
        where: { id },
      });
    } catch (error) {
      LoggerConfig.error(`Error in CrudRepository : update`);
      throw error;
    }
  }

  async delete(id) {
    try {
      return await this.model.destroy({
        where: { id },
      });
    } catch (error) {
      LoggerConfig.error(`Error in CrudRepository : delete`);
      throw error;
    }
  }
}

module.exports = CrudRepository;
