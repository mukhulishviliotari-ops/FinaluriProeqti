import readData from "./readData";
import { notFound } from "next/navigation";

const getSingleProduct = async (id) => {
  if (!id || Number.isNaN(id)) return new Error("product id is mandatory");

  const data = await readData();

  const foundProduct = data.filter((product) => product.id == id);

  if (foundProduct.length == 0) {
    notFound();
  }
  return foundProduct;
};

export default getSingleProduct;
