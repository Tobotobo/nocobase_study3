import { defineCollection } from '@nocobase/database';

export default defineCollection({
  name: 'todos',
  title: 'TODO',
  fields: [
    // ID
    {
      name: 'id',
      type: 'bigInt',
      autoIncrement: true,
      primaryKey: true,
      allowNull: false,
      interface: 'id',
      uiSchema: {
        type: 'number',
        title: '{{t("ID")}}',
        'x-component': 'InputNumber',
        'x-read-pretty': true,
      },
    },
    // タイトル
    {
      name: 'title',
      type: 'string',
      interface: 'input',
      defaultValue: null,
      uiSchema: {
        type: 'string',
        title: 'タイトル',
        'x-component': 'Input',
      },
    },
    // 完了
    {
      name: 'is_done',
      type: 'boolean',
      defaultValue: false,
      allowNull: false,
      interface: 'checkbox',
      uiSchema: {
        type: 'boolean',
        title: '完了',
        'x-component': 'Checkbox',
      },
    },
    // 作成日
    {
      field: 'createdAt',
      name: 'createdAt',
      type: 'date',
      interface: 'createdAt',
      uiSchema: {
        type: 'datetime',
        title: '{{t("Created at")}}',
        'x-component': 'DatePicker',
        'x-component-props': {
          dateFormat: 'YYYY-MM-DD',
        },
        'x-read-pretty': true,
      },
    },
    // 作成者
    {
      name: 'createdBy',
      type: 'belongsTo',
      interface: 'createdBy',
      target: 'users',
      foreignKey: 'createdById',
      targetKey: 'id',
      uiSchema: {
        type: 'object',
        title: '{{t("Created by")}}',
        'x-component': 'AssociationField',
        'x-component-props': {
          fieldNames: {
            value: 'id',
            label: 'nickname',
          },
        },
        'x-read-pretty': true,
      },
    },
    // 最終更新日
    {
      name: 'updatedAt',
      type: 'date',
      field: 'updatedAt',
      interface: 'updatedAt',
      uiSchema: {
        'x-component-props': {
          dateFormat: 'YYYY-MM-DD',
        },
        type: 'datetime',
        title: '{{t("Last updated at")}}',
        'x-component': 'DatePicker',
        'x-read-pretty': true,
      },
    },
    // 最終更新者
    {
      name: 'updatedBy',
      type: 'belongsTo',
      interface: 'updatedBy',
      target: 'users',
      foreignKey: 'updatedById',
      targetKey: 'id',
      uiSchema: {
        type: 'object',
        title: '{{t("Last updated by")}}',
        'x-component': 'AssociationField',
        'x-component-props': {
          fieldNames: {
            value: 'id',
            label: 'nickname',
          },
        },
        'x-read-pretty': true,
      },
    },
  ],
});
