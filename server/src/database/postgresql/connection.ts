import pg from "pg";

export type Db = pg.Pool;

export class PostgresDb {
  private pg: Db;
  constructor(connectionString: string | undefined) {
    this.pg = new pg.Pool({ connectionString, max: 10 });
  }

  ping() {
    return this.pg.query("SELECT 1");
  }

  get(): Db {
    return this.pg;
  }

  async start() {
    try {
      console.log("Connecting to server ... ");
      // AppLogger here
      const i = await this.pg.connect();
      if (i.database) {
        console.log("DB is now connected ✅");
        // AppLogger here
      }
    } catch (error) {
      console.error(error);
      console.log("Db connection fail ❌");
    }
  }
}
