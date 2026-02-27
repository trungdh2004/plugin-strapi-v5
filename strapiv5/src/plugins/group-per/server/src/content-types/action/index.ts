export default {
  schema: {
    kind: 'collectionType',
    collectionName: 'up_action',
    info: {
      singularName: 'action',
      pluralName: 'actions',
      displayName: 'Up.Actions',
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
      actions: {
        type: 'json',
      },
      is_active: {
        type: 'boolean',
        default: true,
      },
      is_owner: {
        type: 'boolean',
        default: false,
      },
      feature: {
        type: 'relation',
        relation: 'manyToOne',
        target: 'plugin::group-per.feature',
        inversedBy: 'actions',
      },
    },
  },
};
