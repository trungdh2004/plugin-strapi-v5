import lifecycles from './lifecycles';

export default {
  schema: {
    kind: 'collectionType',
    collectionName: 'cron_jobs',
    info: {
      singularName: 'cron-job',
      pluralName: 'cron-jobs',
      displayName: 'Cron Job',
      description: 'Scheduled cron jobs managed by the cron plugin',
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
        required: true,
        unique: true,
      },
      schedule: {
        type: 'string',
        required: true,
      },
      executeScriptFromFile: {
        type: 'boolean',
        default: true,
      },
      pathToScript: {
        type: 'string',
      },
      script: {
        type: 'text',
      },
      iterationsLimit: {
        type: 'integer',
        min: -1,
        default: -1,
      },
      iterationsCount: {
        type: 'integer',
        default: 0,
      },
      startDate: {
        type: 'datetime',
      },
      endDate: {
        type: 'datetime',
      },
      latestExecutionLog: {
        type: 'json',
      },
      lastRun: {
        type: 'datetime',
      },
      status: {
        type: 'string',
      },
      isActive: {
        type: 'boolean',
        default: false,
      },
      oneTimesRun: {
        type: 'boolean',
      },
    },
  },
  lifecycles,
};
