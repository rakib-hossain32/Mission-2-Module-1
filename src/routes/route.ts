import type { IncomingMessage, ServerResponse } from "http";
import { productController } from "../controller/product.controller";

export const routeHandler = (req: IncomingMessage, res: ServerResponse) => { 
    const url = req.url;
    const method = req.method;

    if (url === "/" && method === "GET") {
      // console.log('This is Root Route')
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ message: "this is root route" }));
    }

    else if (url?.startsWith("/products")) {
           productController(req, res);
    }


    else {
      res.writeHead(404, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "Route not found" }));
    }
 }