import { useRef } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { apiClient } from "@/lib/apiClient";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

interface FormData {
  title: string;
  description: string;
  price: number;
}

const AddNewProduct = () => {
  const titleRef = useRef<HTMLInputElement>(null);
  const descRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const priceRef = useRef<HTMLInputElement>(null);

  const { mutate, isSuccess } = useMutation<FormData, Error, FormData>({
    mutationFn: async (formData: FormData) => {
      const response = await apiClient.post(`/products`, formData);
      return response.data;
    },
  });

  if (isSuccess) {
    navigate("/product");
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!titleRef.current || !descRef.current || !priceRef.current) return;

    const formData: FormData = {
      title: titleRef.current.value,
      description: descRef.current.value,
      price: Number(priceRef.current.value),
    };

    mutate(formData);
  };

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Add New Product</CardTitle>
          <CardDescription>
            Fill the details below to add a new product
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input ref={titleRef} id="title" type="text" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Input ref={descRef} id="description" type="text" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="price">Price</Label>
              <Input ref={priceRef} id="price" type="number" required />
            </div>
            <Button type="submit" className="w-full">
              Add Product
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddNewProduct;
