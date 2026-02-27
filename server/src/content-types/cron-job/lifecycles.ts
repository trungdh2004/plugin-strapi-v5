import cronEngine from '../../cron';

export default {
  afterUpdate({ result: cronJob }: { result: any }) {
    if (cronEngine) cronEngine.updateJob(cronJob);
  },
  afterDelete({ result: cronJob }: { result: any }) {
    if (cronEngine) cronEngine.deleteJob(cronJob);
  },
};
