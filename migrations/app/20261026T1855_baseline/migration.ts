#!/usr/bin/env -S bun
import {
  col,
  fn,
  lit,
  Migration,
  MigrationCLI,
  primaryKey,
  sql,
} from "@prisma/orm-postgres/migration";
import type { Contract as End } from "../../snapshots/116ee7cbc428e6e1efed41d68e50e0b5c36ae69dcef8899f402fc7357e42afcc/contract";
import endContract from "../../snapshots/116ee7cbc428e6e1efed41d68e50e0b5c36ae69dcef8899f402fc7357e42afcc/contract.json" with {
  type: "json",
};

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: "public" }),
      this.createTable({
        schema: "public",
        table: "Product",
        columns: [
          col("createdAt", "timestamp(3)", {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: {
              codecId: "pg/timestamp-string@1",
              typeParams: { precision: 3 },
            },
          }),
          col("id", "text", {
            notNull: true,
            codecRef: { codecId: "pg/text@1" },
          }),
          col("lowStockAt", "int4", { codecRef: { codecId: "pg/int4@1" } }),
          col("name", "text", {
            notNull: true,
            codecRef: { codecId: "pg/text@1" },
          }),
          col("price", "numeric(12,2)", {
            notNull: true,
            codecRef: {
              codecId: "pg/numeric@1",
              typeParams: { precision: 12, scale: 2 },
            },
          }),
          col("quantity", "int4", {
            notNull: true,
            default: lit(0),
            codecRef: { codecId: "pg/int4@1" },
          }),
          col("sku", "text", { codecRef: { codecId: "pg/text@1" } }),
          col("updatedAt", "timestamp(3)", {
            notNull: true,
            codecRef: {
              codecId: "pg/timestamp-string@1",
              typeParams: { precision: 3 },
            },
          }),
          col("userId", "text", {
            notNull: true,
            codecRef: { codecId: "pg/text@1" },
          }),
        ],
        constraints: [primaryKey(["id"])],
      }),
      this.createIndex({
        schema: "public",
        table: "Product",
        index: "Product_createdAt_idx",
        columns: ["createdAt"],
      }),
      this.createIndex({
        schema: "public",
        table: "Product",
        index: "Product_sku_key",
        columns: ["sku"],
        extras: { unique: true },
      }),
      this.createIndex({
        schema: "public",
        table: "Product",
        index: "Product_userId_name_idx",
        columns: ["userId", "name"],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
