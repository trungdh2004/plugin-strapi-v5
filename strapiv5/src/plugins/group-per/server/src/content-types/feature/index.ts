export default {
  schema: {
    kind: 'collectionType',
    collectionName: 'up_feature',
    info: {
      singularName: 'feature',
      pluralName: 'features',
      displayName: 'Up.Feature',
    },
    options: {
      draftAndPublish: false,
    },
    pluginOptions: {
      'content-manager': {
        visible: true,
      },
      'content-type-builder': {
        visible: true,
      },
    },
    attributes: {
      name: {
        type: 'string',
      },
      description: {
        type: 'text',
      },
      is_owner: {
        type: 'boolean',
        default: false,
      },
      is_active: {
        type: 'boolean',
        default: true,
      },
      actions: {
        type: 'relation',
        relation: 'oneToMany',
        target: 'plugin::group-per.action',
        mappedBy: 'feature',
        configurable: false,
      },
    },
  },
};
