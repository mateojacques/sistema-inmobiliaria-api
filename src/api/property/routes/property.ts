/**
 * property router
 */

import { factories } from '@strapi/strapi';

export default factories.createCoreRouter('api::property.property', {
  config: {
    update: {
      policies: ['api::property.is-owner'],
    },
    delete: {
      policies: ['global::is-admin'],
    },
    findOne: {
      policies: ['api::property.is-owner'],
    },
  },
});