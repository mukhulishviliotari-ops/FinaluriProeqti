const validator = ({ title, description, price, image, category }) => {
if(!title || title === "" || typeof title !== "string" || title.length < 2) throw new Error("Title is not valid!");

if(!description || typeof description !== "string" || description.length < 10) throw new Error("Description is not valid!");

if(!price || typeof price !== "number" || !isFinite(price) || price <= 0) throw new Error("Price is not valid!");

if(!image || typeof image !== "string") throw new Error("Image is not valid!");

if(!category || typeof category !== "string" || category.length < 4) throw Error("Category is not valid!");
};
export default validator;