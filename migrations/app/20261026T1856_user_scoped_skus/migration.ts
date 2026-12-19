#!/usr/bin/env -S bun
import { Migration, MigrationCLI } from "@prisma/orm-postgres/migration";
import type { Contract as End } from "../../snapshots/0eb8bfc2aec2eeff7488aba4cdd8d7bd94c6d22e21799d2a4278561e88796ade/contract";
import endContract from "../../snapshots/0eb8bfc2aec2eeff7488aba4cdd8d7bd94c6d22e21799d2a4278561e88796ade/contract.json" with {
  type: "json",
};
import type { Contract as Start } from "../../snapshots/116ee7cbc428e6e1efed41d68e50e0b5c36ae69dcef8899f402fc7357e42afcc/contract";
import startContract from "../../snapshots/116ee7cbc428e6e1efed41d68e50e0b5c36ae69dcef8899f402fc7357e42afcc/contract.json" with {
  type: "json",
};

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropIndex({
        schema: "public",
        table: "Product",
        index: "Product_sku_key",
      }),
      this.createIndex({
        schema: "public",
        table: "Product",
        index: "Product_userId_sku_key",
        columns: ["userId", "sku"],
        extras: { unique: true },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
