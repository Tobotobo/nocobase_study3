import { Plugin } from '@nocobase/server';

export class PluginTodoServer extends Plugin {
  async afterAdd() {}

  async beforeLoad() {}

  async load() {
    const logger = this.createLogger({
      // Output to /storage/logs/main/custom-plugin/YYYY-MM-DD.log
      dirname: 'custom-plugin',
      filename: '%DATE%.log',
      transports: ['dailyRotateFile'],
    });
    logger.info('load - start');

    // これは例示であり、helloコレクションのすべての操作を公開することを示しています
    logger.info('acl');
    // 対象のコレクションへの REST API によるすべての操作を公開する
    this.app.acl.allow('todos', '*', 'public');

    logger.info('repo');

    // 対象のコレクションをデータソースに表示しページに配置可能にする
    const repo = this.db.getRepository<any>('collections');
    if (repo) {
      await repo.db2cm('todos');
    }

    logger.info('load - end');
  }

  async install() {}

  async afterEnable() {}

  async afterDisable() {}

  async remove() {}
}

export default PluginTodoServer;
