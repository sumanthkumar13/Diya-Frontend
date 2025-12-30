import api from "@/lib/axios";

export async function fetchCategories() {
  const res = await api.get("/wholesaler/categories");
  return res.data;
}

export async function createCategory(name: string) {
  const res = await api.post("/wholesaler/categories", { name });
  return res.data;
}
export async function fetchCategoryTree() {
  const res = await api.get("/wholesaler/categories/tree");
  return res.data;
}
export async function fetchSubcategories(categoryId: string) {
  const res = await api.get(`/wholesaler/subcategories/${categoryId}`);
  return res.data;
}
export async function createSubcategory(categoryId: string, name: string) {
  const res = await api.post(`/wholesaler/subcategories`, {
    categoryId,
    name
  });
  return res.data;
}
export async function fetchSubcategoriesByCategory(categoryId: string) {
  const res = await api.get(`/wholesaler/subcategories/category/${categoryId}`);
  return res.data;
}

export async function fetchChildren(parentId: string) {
  const res = await api.get(`/wholesaler/subcategories/children/${parentId}`);
  return res.data;
}



