import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { apiClient } from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

interface Post {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

const HomePage = () => {
  // const [posts, setPosts] = useState<Post[]>([]);
  const navigate = useNavigate();
  // useEffect(() => {
  //   const fetchPosts = async () => {
  //     const response = await fetch(`${BASE_URL}/posts`);
  //     const posts = (await response.json()) as Post[];
  //     setPosts(posts);
  //   };
  //   fetchPosts();
  // }, []);

  const fetchProducts = async () => {
    const res = await apiClient.get("/products");
    return res.data;
  };

  const { data, error, isLoading } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: fetchProducts,
  });

  if (error) {
    console.log("Error in data fetching");
  }

  const addNewProduct = (id: number) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="grid grid-cols-4 gap-6 p-6">
      {/* <Card>
        {data?.map((post) => (
          <div key={post.id}>
            <div>{post.id}</div>
            <div>{post.title}</div>
          </div>
        ))}
      </Card> */}
      {isLoading ? (
        Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} className="flex flex-col justify-between">
            <CardHeader>
              <CardContent>
                <Skeleton className="h-[200px] w-full rounded-lg" />
              </CardContent>
              <CardTitle>
                <Skeleton className="h-4 w-[80%]" />
              </CardTitle>
              <CardDescription>
                <Skeleton className="h-3 w-full mb-2" />
                <Skeleton className="h-3 w-3/4" />
              </CardDescription>
            </CardHeader>
            <CardFooter className="flex justify-between items-center">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-8 w-20 rounded-lg" />
            </CardFooter>
          </Card>
        ))
      ) : (
        <>
          {data?.map((post) => (
            <Card className="flex justify-between flex-col">
              <CardHeader key={post.id}>
                <CardContent>
                  <img
                    className="h-[200px] w-full object-cover object-center"
                    src={post.image}
                    alt="image"
                  />
                </CardContent>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>
                  {" "}
                  {post.description.slice(0, 70)}
                </CardDescription>
                {/* <CardAction>Card Action</CardAction> */}
              </CardHeader>
              <CardFooter className="flex justify-between items-center">
                <p className="font-bold">${post.price}</p>
                <Button onClick={() => addNewProduct(post.id)}>
                  Add to cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </>
      )}
    </div>
  );
};

export default HomePage;
