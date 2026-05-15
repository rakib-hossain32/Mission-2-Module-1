import fs from "fs";

const filePath = process.cwd() + "/src/database/db.json";

export const readProducts = () => { 
    console.log(process.cwd())
    console.log(filePath)

    const products = fs.readFileSync(filePath, "utf-8");

    
    return JSON.parse(products);
 }

 export const insertProduct = (payload: any) => { 
    console.log(payload)
    fs.writeFileSync(filePath,JSON.stringify(payload))
  }