import readData from "./readData";

export async function getAllProductData(category, id) {
  try {
    const productData = await readData();

    if (category === "undefined" || category === undefined || category === null) {
      return productData;
    }

    return productData.filter((product) => {
      return product.category.includes(category.trim());
    });
  } catch (err) {
    throw err;
  }
}
