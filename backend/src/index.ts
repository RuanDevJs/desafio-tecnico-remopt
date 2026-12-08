import "dotenv/config"

import { app } from "./app.js";
import { dotenv } from "./config/dotenv.js";

const URI = `http://${dotenv.SERVER_HOST}:${dotenv.SERVER_PORT}`;
app.listen(5150, "localhost", () => { console.log(`Server is listening at ${URI}`); });
