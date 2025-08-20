import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { apiClient } from "@/lib/apiClient";
import { Skeleton } from "./ui/skeleton";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();

  const { data, error, isLoading } = useQuery<Product>({
    queryKey: ["product", id],
    queryFn: async () => {
      const res = await apiClient.get(`/products/${id}`);
      return res.data;
    },
  });

  if (error) {
    console.log("Error in fetching data");
  }
  return (
    <div className="p-8">
      <h1 className="font-bold text-4xl mb-4">Buy Now</h1>
      {isLoading ? (
        <Card className="grid grid-cols-7">
          {/* Image Skeleton */}
          <CardContent className="col-span-2 flex items-center justify-center">
            <Skeleton className="h-[300px] w-full" />
          </CardContent>

          {/* Text Content Skeleton */}
          <CardContent className="col-span-5">
            <CardHeader>
              <CardTitle>
                <Skeleton className="h-6 w-3/4" />
              </CardTitle>
              <CardDescription>
                <Skeleton className="h-4 w-1/3 mt-2" />
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
              </div>
              <Skeleton className="h-6 w-24 mt-4" /> {/* price */}
              <Skeleton className="h-10 w-32 mt-4 rounded-xl" />{" "}
              {/* Buy button */}
            </CardContent>
          </CardContent>
        </Card>
      ) : (
        <Card className="grid grid-cols-7">
          <CardContent className="col-span-2">
            <img
              src={data?.image}
              alt={data?.title}
              className="h-[300px] w-full object-contain"
            />
          </CardContent>
          <CardContent className="col-span-5">
            <CardHeader>
              <CardTitle className="text-xl">{data?.title}</CardTitle>
              <CardDescription>{data?.category}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mt-4 text-gray-700">{data?.description}</p>
              <p className="mt-2 text-lg font-bold">${data?.price}</p>
              <Button className="mt-4 w-fit">Buy Now</Button>
            </CardContent>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ProductDetails;
