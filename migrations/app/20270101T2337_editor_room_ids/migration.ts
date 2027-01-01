#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c59cec8351348b427774d4c4ed1dd1f2e3b068c8f17974444af4c6a45efce7ac/contract';
import endContract from '../../snapshots/c59cec8351348b427774d4c4ed1dd1f2e3b068c8f17974444af4c6a45efce7ac/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/fdf0becfa586a8cbea74a652cb10af01fcf5e75cbab342ef595a801eb4033787/contract';
import startContract from '../../snapshots/fdf0becfa586a8cbea74a652cb10af01fcf5e75cbab342ef595a801eb4033787/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'ProjectCollaborator',
        constraint: 'ProjectCollaborator_projectId_fkey',
        kind: 'foreignKey',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'Project',
        column: 'id',
        type: 'text',
        using: '"id"::text',
      }),
      this.alterColumnType({
        schema: 'public',
        table: 'ProjectCollaborator',
        column: 'projectId',
        type: 'text',
        using: '"projectId"::text',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ProjectCollaborator',
        foreignKey: {
          name: 'ProjectCollaborator_projectId_fkey',
          columns: ['projectId'],
          references: { schema: 'public', table: 'Project', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
