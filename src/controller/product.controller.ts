import type { IncomingMessage, ServerResponse } from "http";
import { insertProduct, readProducts } from "../service/product.service";
import type { IProduct } from "../types/product.type";
import { parseBody } from "../utility/parseBody";
import { sendResponse } from "../utility/sendRsponse";

export const productController = async (
  req: IncomingMessage,
  res: ServerResponse,
) => {
  const url = req.url;
  const method = req.method;

  // console.log("request", req)

  const urlParts = url?.split('/');
  const id = urlParts && urlParts[1] === "products" ? Number(urlParts[2]) : null;
  // console.log( id)



  const products = readProducts();

  if (url === "/products" && method === "GET") {
    try {

      return sendResponse(res, 200, true, "Products retrived succeefully", products)

    } catch (error) {

      return sendResponse(res, 500, false, "Something is worng")
    }
  }





  else if (method === "GET" && id !== null) {
    const product = products.find((p: IProduct) => p.id === id);

    if (!product) {
      return sendResponse(res, 404, false, "Product found")
    }

    if (product) {
      try {

        return sendResponse(res, 200, true, "Product retrived succeefully", product)
      } catch (error) {

        return sendResponse(res, 404, false, "Product found", error)
      }
      // res.writeHead(200, { "content-type": "application/json" });
      // res.end(JSON.stringify({ message: "Product found", data: product }));
    }
  }


  else if (method === "POST" && url === "/products") {

    const body = await parseBody(req)
    // console.log("body", body)

    try {
      const newProduct = {
        id: Date.now(),
        ...body,
      }
      // console.log(newProduct)
      products.push(newProduct)

      insertProduct(products)

      return sendResponse(res, 200, true, "Product retrived succeefully", newProduct)
    } catch (error) {
      return sendResponse(res, 404, false, "Product found", error)
    }
  }

  else if (method === "PUT" && id !== null) {
    const body = await parseBody(req)

    const products = readProducts()

    const index = products.findIndex((p: IProduct) => p.id === id)
    if (index < 0) {
      return sendResponse(res, 404, false, "Product not found")
    }




    try {
      products[index] = {
        id: products[index].id, ...body
      }

      insertProduct(products)

      return sendResponse(res, 200, true, "Product updated succeefully", products[index])

    } catch (error) {

      return sendResponse(res, 404, false, "Product not found", error)
    }
  }

  else if (method === "DELETE" && id !== null) {
    const products = readProducts()

    const index = products.findIndex((p: IProduct) => p.id === id)

    if (index < 0) {
      return sendResponse(res, 404, false, "Product not found")

    }



    try {
      products.splice(index, 1)

      insertProduct(products)

      return sendResponse(res, 200, true, "Product delete succeefully!")

    } catch (error) {
      return sendResponse(res, 404, false, "Product not found", error)
    }
  }
};
