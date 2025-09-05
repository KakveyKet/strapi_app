'use strict';

/**
 * newpost service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::newpost.newpost');
