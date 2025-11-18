# nocobase_study3

![alt text](docs/images/1763489570578.png)

NocoBase v2 ドキュメント  
https://v2.docs.nocobase.com/  


create-nocobase-app Installation  
https://v2.docs.nocobase.com/get-started/installation/create-nocobase-app  

```sh
npx create-nocobase-app@2.0.0-alpha.40 my-nocobase-app -d postgres \
   -e DB_HOST=localhost \
   -e DB_PORT=5432 \
   -e DB_DATABASE=nocobase \
   -e DB_USER=nocobase \
   -e DB_PASSWORD=nocobase \
   -e TZ=Asia/Tokyo
```

```sh
code my-nocobase-app
```

※以下は `my-nocobase-app` で実行

```sh
yarn install
yarn nocobase install --lang=ja-JP
```

```sh
yarn dev
```

http://localhost:13000  
ID: `admin@nocobase.com`  
PW: `admin123`

```sh
yarn pm create @my-project/plugin-todo
```

tsconfig.json で以下のエラーが発生する。  
```
入力ファイルを上書きすることになるため、ファイル '/workspaces/nocobase_study3/my-nocobase-app/packages/plugins/@my-project/plugin-todo/client.d.ts' を書き込めません。
入力ファイルを上書きすることになるため、ファイル '/workspaces/nocobase_study3/my-nocobase-app/packages/plugins/@my-project/plugin-todo/client.js' を書き込めません。
入力ファイルを上書きすることになるため、ファイル '/workspaces/nocobase_study3/my-nocobase-app/packages/plugins/@my-project/plugin-todo/server.d.ts' を書き込めません。
入力ファイルを上書きすることになるため、ファイル '/workspaces/nocobase_study3/my-nocobase-app/packages/plugins/@my-project/plugin-todo/server.js' を書き込めません。
```
→ `allowJs` をコメントアウト

tsconfig.json
```json
    // "allowJs": true,
```

~~plugins フォルダへのシンボリックリンクを作成　※ソース管理用に実体を my-nocobase-app の外に~~  
→　エラーになって起動しなくなった
```sh
rm -rf ./my-nocobase-app/packages/plugins
rm -f ./my-nocobase-app/packages/plugins
ln -s "$(pwd)/plugins" ./my-nocobase-app/packages/plugins
```

Synchronizing Database Structure  
https://v2.docs.nocobase.com/plugin-development/server/collections#synchronizing-database-structure  

```sh
yarn nocobase upgrade
```

同期中に例外またはダーティ データが発生した場合は、アプリケーションを再インストールしてテーブル構造を再構築できます。
```sh
yarn nocobase install -f
```
