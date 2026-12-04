import { App } from "./app.ts";

const app = App.get();
const start = async () => {
  try {
    await app.start();
  } catch (err) {
    fastify.log.error(err);

    app.close();
    process.exit(1);
  }
};
start();
