import { useState } from "react";
import { 
  Search, 
  Plus, 
  Edit2, 
  MoreHorizontal, 
  Filter,
  Package,
  AlertTriangle,
  Eye,
  EyeOff
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const mockProducts = [
  {
    id: "P001",
    name: "Surf Excel Quick Wash 1kg",
    category: "Household",
    subcategory: "Detergents",
    price: "₹180",
    mrp: "₹210",
    stock: 145,
    status: "In Stock"
  },
  {
    id: "P002",
    name: "Parle-G Gold Biscuits (Box)",
    category: "Snacks",
    subcategory: "Biscuits",
    price: "₹10",
    mrp: "₹12",
    stock: 500,
    status: "In Stock"
  },
  {
    id: "P003",
    name: "Lux International Soap",
    category: "Personal Care",
    subcategory: "Soaps",
    price: "₹120",
    mrp: "₹140",
    stock: 24,
    status: "Low Stock"
  },
  {
    id: "P004",
    name: "Tata Salt 1kg",
    category: "Groceries",
    subcategory: "Essentials",
    price: "₹22",
    mrp: "₹25",
    stock: 0,
    status: "Out of Stock"
  },
  {
    id: "P005",
    name: "Maggi Masala Noodles 70g",
    category: "Snacks",
    subcategory: "Instant Food",
    price: "₹12",
    mrp: "₹14",
    stock: 210,
    status: "In Stock"
  }
];

export default function MyBusiness() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-gray-900">Product Management</h1>
          <p className="text-sm text-gray-500">Manage your catalog, pricing, and inventory.</p>
        </div>
        <Button className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-sm">
          <Plus className="h-4 w-4" />
          Add Product
        </Button>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="w-full justify-start bg-white border border-gray-200 rounded-xl p-1 mb-6 h-auto">
          <TabsTrigger value="products" className="rounded-lg px-4 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Products</TabsTrigger>
          <TabsTrigger value="categories" className="rounded-lg px-4 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Categories</TabsTrigger>
          <TabsTrigger value="info" className="rounded-lg px-4 py-2 data-[state=active]:bg-primary/10 data-[state=active]:text-primary">Business Info</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-4 mt-0">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search products..." 
                className="pl-10 bg-gray-50 border-gray-200 w-full"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" className="gap-2 bg-white whitespace-nowrap">
              <Filter className="h-4 w-4" /> Filter Category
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
                {mockProducts.map((product) => (
                  <TableRow key={product.id} className="hover:bg-gray-50/50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400">
                          <Package className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <p className="text-xs text-gray-500">SKU: {product.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200 font-normal">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="font-medium text-gray-900">{product.price}</div>
                      <div className="text-xs text-gray-400 line-through">{product.mrp}</div>
                    </TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <StatusBadge status={product.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-primary">
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Switch />
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="categories">
          <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-500">Category management coming soon.</p>
          </div>
        </TabsContent>
        
        <TabsContent value="info">
          <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl">
            <p className="text-gray-500">Business details management coming soon.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "In Stock") {
    return <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 font-normal">In Stock</Badge>;
  }
  if (status === "Low Stock") {
    return <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200 font-normal animate-pulse">Low Stock</Badge>;
  }
  return <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200 font-normal">Out of Stock</Badge>;
}
