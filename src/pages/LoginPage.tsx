// import { login } from "@/api/api";
// import { Button } from "@/components/ui/button";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { apiClient } from "@/lib/apiClient";
// import { cn } from "@/lib/utils";
// import { useMutation } from "@tanstack/react-query";
// import { useRef } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const LoginPage = () => {

//   // SEND DATA ON SERVER WE USE MUTATION
//   const { mutate: addProductMutation } = useMutation({
//     mutationFn: async () => {
//       apiClient.post("/products", formData, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });
//     },
//     onSuccess: () => console.log("Data Fetched Successfully"),
//     onError: () => {
//       console.log("Error In Data");
//     },
//   });

//   const handleLoginSubmit = (e: React.FormEvent) => {
//     e.preventDefault(); // stop page reload
//     const formData = {

//     };
//   };

//   return (
//     <div className="w-full h-screen flex justify-center items-center">
//       <div className={cn("flex flex-col gap-6 min-w-[350px]")}>
//         <Card>
//           <CardHeader>
//             <CardTitle>Login to your account</CardTitle>
//             <CardDescription>
//               Enter your email below to login to your account
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <form onSubmit={handleLoginSubmit}>
//               <div className="flex flex-col gap-6">
//                 <div className="grid gap-3">
//                   <Label htmlFor="email">Email</Label>
//                   <Input
//                     ref={usernameRef}
//                     id="email"
//                     type="text"
//                     placeholder="enter name"
//                     required
//                   />
//                 </div>
//                 <div className="grid gap-3">
//                   <div className="flex items-center">
//                     <Label htmlFor="password">Password</Label>
//                     <a
//                       href="#"
//                       className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
//                     >
//                       Forgot your password?
//                     </a>
//                   </div>
//                   <Input
//                     ref={passwordRef}
//                     id="password"
//                     type="password"
//                     required
//                   />
//                 </div>
//                 <div className="flex flex-col gap-3">
//                   <Button type="submit" className="w-full">
//                     Login
//                   </Button>
//                 </div>
//               </div>
//               <div className="mt-4 text-center text-sm">
//                 Don&apos;t have an account?{" "}
//                 <Link
//                   to={"/auth/sign-in"}
//                   className="underline underline-offset-4"
//                 >
//                   Sign up
//                 </Link>
//               </div>
//             </form>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// };

// export default LoginPage;

import React from "react";

const LoginPage = () => {
  return <div>LoginPage</div>;
};

export default LoginPage;
