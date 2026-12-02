export const formatCategory = (category: string) => {
  const categoryArray = category.split("_");
  return categoryArray.join(" ");
};
