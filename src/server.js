import { app } from "./app.js";
import { env } from "./env.js";

const port = parseInt(env.PORT, 10);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
