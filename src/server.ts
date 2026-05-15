import { createServer, IncomingMessage, Server, ServerResponse } from "http";
import { routeHandler } from "./routes/route";
import config from "./config/index";

const server: Server = createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    console.log(req.url);
    console.log(req.method);
    routeHandler(req,res);
  },
);

server.listen(config.port, () => {
  console.log(`server is running on the port ${config.port}`);
});

// const catchAsync = (fn: RequesHandler) => ()