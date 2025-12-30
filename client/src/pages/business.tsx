import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import {
  Search,
  Plus,
  Edit2,
  Filter,
  Package,
  Eye,
  EyeOff,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import {
  fetchProducts,
  toggleProductActive,
  toggleProductVisibility,
} from "@/services/product";
import {
  fetchCategories,
  fetchSubcategories,
  createSubcategory,
  fetchSubcategoriesByCategory,
  fetchChildren
} from "@/services/category";


/**
 * FINAL SAFE PRODUCT TYPE
 * Fully aligned with ProductResponseDTO
 */
type Product = {
  id: string;
  name: string;
  sku?: string;
  categoryName?: string;
  price: number;
  mrp?: number;
  stock: number;
  status?: string;
  isActive: boolean;
  visibleToRetailer: boolean;
};

export default function MyBusiness() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetchCategories().then(setCategories);
  }, []);

  useEffect(() => {
    load();
  }, [page, searchQuery]);

  async function load() {
    try {
      setLoading(true);
      const data = await fetchProducts(page, 20, searchQuery);
      setProducts(data.content || []);
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  }

  const handleToggleActive = async (productId: string, active: boolean) => {
    try {
      await toggleProductActive(productId, active);
      load(); // always re-sync with backend truth
    } catch (error) {
      console.error("Failed to toggle active status", error);
    }
  };

  const handleToggleVisibility = async (
    productId: string,
    visible: boolean
  ) => {
    try {
      await toggleProductVisibility(productId, visible);
      load();
    } catch (error) {
      console.error("Failed to toggle visibility", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">
            Product Management
          </h1>
          <p className="text-sm text-gray-500">
            Manage your catalog, pricing, and inventory.
          </p>
        </div>
        <Button
          className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-sm"
          onClick={() => setLocation("/products/new")}
        >
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="w-full justify-start bg-white border border-gray-200 rounded-xl p-1 mb-6 h-auto">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="info">Business Info</TabsTrigger>
        </TabsList>

        {/* PRODUCTS TAB */}
        <TabsContent value="products" className="space-y-4 mt-0">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search products..."
                className="pl-10 bg-gray-50 border-gray-200 w-full"
                value={searchQuery}
                onChange={(e) => {
                  setPage(0);
                  setSearchQuery(e.target.value);
                }}
              />
            </div>
            <Button variant="outline" className="gap-2 bg-white">
              <Filter className="h-4 w-4" />
              Filter Category
            </Button>
          </div>

          <Card className="bg-white border-gray-200 shadow-sm overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="w-[300px]">Product Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {loading && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-gray-500">
                      Loading products…
                    </TableCell>
                  </TableRow>
                )}

                {!loading && products.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-gray-500">
                      No products found.
                    </TableCell>
                  </TableRow>
                )}

                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Package className="h-5 w-5 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-gray-500">
                            SKU: {product.sku || product.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant="secondary">
                        {product.categoryName || "Uncategorized"}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div>₹{product.price}</div>
                      {product.mrp && (
                        <div className="text-xs text-gray-400 line-through">
                          ₹{product.mrp}
                        </div>
                      )}
                    </TableCell>

                    <TableCell>{product.stock}</TableCell>

                    <TableCell>
                      <StatusBadge
                        status={
                          product.status ||
                          (product.stock > 0 ? "In Stock" : "Out of Stock")
                        }
                      />
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            handleToggleVisibility(
                              product.id,
                              !product.visibleToRetailer
                            )
                          }
                        >
                          {product.visibleToRetailer ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </Button>

                        <Button variant="ghost" size="icon">
                          <Edit2 className="h-4 w-4" />
                        </Button>

                        <Switch
                          checked={product.isActive}
                          onCheckedChange={(val) =>
                            handleToggleActive(product.id, val)
                          }
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* STUB TABS */}
        <TabsContent value="categories" className="space-y-4 mt-0">
          <Card className="bg-white border-gray-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Your Categories</span>

                <Button
                  className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-sm"
                  onClick={() => setLocation("/categories")}
                >
                  + Manage Categories
                </Button>
              </CardTitle>
            </CardHeader>

            <CardContent>
              {!categories?.length && (
                <div className="text-center text-gray-500 py-6">
                  No categories created yet.
                </div>
              )}

              <div className="space-y-2">
                {categories?.map((cat) => (
                  <TreeNode key={cat.id} id={cat.id} name={cat.name} />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>



        <TabsContent value="info">
          <div className="p-12 text-center border-2 border-dashed">
            Business details management coming soon.
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "In Stock")
    return (
      <Badge className="bg-green-50 text-green-700 border-green-200">
        In Stock
      </Badge>
    );

  if (status === "Low Stock")
    return (
      <Badge className="bg-yellow-50 text-yellow-700 border-yellow-200 animate-pulse">
        Low Stock
      </Badge>
    );

  return (
    <Badge className="bg-red-50 text-red-700 border-red-200">
      Out of Stock
    </Badge>
  );
}
function TreeNode({
  id,
  name,
  level = 0
}: {
  id: string;
  name: string;
  level?: number;
}) {

  const [open, setOpen] = useState(false);
  const [children, setChildren] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");

  async function toggleNode() {
    if (open) {
      setOpen(false);
      return;
    }

    try {
      setLoading(true);
      let data;

if (level === 0) {
  data = await fetchSubcategoriesByCategory(id);
} else {
  data = await fetchChildren(id);
}

      setChildren(data);
      setOpen(true);
    } finally {
      setLoading(false);
    }
  }

  async function addChild() {
    if (!newName.trim()) return;
    try {
      setAdding(true);
      await createSubcategory(id, newName.trim());
      const updated = await fetchSubcategories(id);
      setChildren(updated);
      setNewName("");
      setOpen(true);
    } finally {
      setAdding(false);
    }
  }

  return (
    <div className="border rounded-md px-4 py-2 bg-white">
      {/* HEADER */}
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => toggleNode()}
      >
        <span className="font-medium capitalize">
          {"› ".repeat(level)}
          {name}
        </span>

        <span className="text-xs text-gray-400">
          {loading ? "Loading…" : open ? "Hide" : "View"}
        </span>
      </div>

      {/* CHILDREN */}
      {open && (
        <div className="mt-3 ml-4 space-y-2 border-l pl-4">

          {!children.length && (
            <p className="text-sm text-gray-400">No subcategories</p>
          )}

          {children.map((child) => (
            <TreeNode
              key={child.id}
              id={child.id}
              name={child.name}
              level={level + 1}
            />
          ))}

          {/* ADD SUB INLINE */}
          <div className="flex gap-2 mt-2" onClick={(e) => e.stopPropagation()}>
            <Input
              placeholder="Add subcategory"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="h-9"
            />
            <Button disabled={adding} onClick={addChild} className="h-9">
              +
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
