import { createApp } from "./app.js";
import { env } from "./config/env.js";

const app = createApp();

app.listen(env.PORT ?? 6060, () => console.log(`Server running on port - ${env.PORT}`))