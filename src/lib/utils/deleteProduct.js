import readData from "./readData";
import writeData from "./writeData";

const deleteProduct = async (id) => {
  if (!id || id === " ") throw new Error("id is required to delete!");
  const data = await readData();
  let found = false;

  const filteredArray = data.filter((product) => {
    if (product.id === id) found = true;
    return product.id !== id;
  });

  if (!found) {
    throw new Error(`Product id:${id} couldn't been found!`);
  }

  await writeData(filteredArray);

  return { message: `Product id:${id} has been deleted!` };
};

export default deleteProduct;
