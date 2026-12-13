import readData from "./readData";
import writeData from "./writeData";

const editProduct = async (id, modifiedProperties) => {
  const data = await readData();
  
  const modifiedArray = data.map((product) => product.id === id ? { ...product, ...modifiedProperties } : product);

  await writeData(modifiedArray);

  return { message: `Product id:${id} has been modified!` };
};

export default editProduct;