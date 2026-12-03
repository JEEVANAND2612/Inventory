// "use client";

// import {
//   Box,
//   Button,
//   Flex,
//   Heading,
//   Input,
//   Stack,
//   Text,
// } from "@chakra-ui/react";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function SignInPage() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const handleSignIn = async () => {
//     if (!email || !password) {
//       alert("Please fill in all fields");
//       return;
//     }

//     setIsLoading(true);

//     try {
//       const res = await fetch(
//         "http://localhost:8000/api/v1/auth/login",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           credentials: "include", // ✅ REQUIRED
//           body: JSON.stringify({ email, password }),
//         }
//       );

//       const data = await res.json();

//       if (!res.ok) {
//         throw new Error(data.detail || "Login failed");
//       }

//       router.push("/inventory");
//     } catch (err: any) {
//       alert(err.message || "Sign in failed");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <Flex minH="100vh" align="center" justify="center" bg="teal.50">
//       <Box bg="white" p={8} rounded="2xl" shadow="lg" w="md">
//         <Stack gap={4}>
//           <Heading textAlign="center" color="teal.600">
//             Inventory Login
//           </Heading>

//           <Input
//             id="email"
//             name="email"
//             type="email"
//             placeholder="Email"
//             autoComplete="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <Input
//             id="password"
//             name="password"
//             type="password"
//             placeholder="Password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <Button
//             bg="teal.700"
//             color="white"
//             onClick={handleSignIn}
//             loading={isLoading}   // ✅ FIXED
//           >
//             Sign In
//           </Button>

//           <Text fontSize="sm" textAlign="center">
//             Don’t have an account?{" "}
//             <Button
//               bg="teal.700"
//               onClick={() => router.push("/sign-up")}
//             >
//               Sign up
//             </Button>
//           </Text>
//         </Stack>
//       </Box>
//     </Flex>
//   );
// }

"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch(
        "http://localhost:8000/api/v1/auth/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.detail || "Login failed");
      }

      router.push("/inventory");
    } catch (err: any) {
      alert(err.message || "Sign in failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Flex minH="100vh" align="center" justify="center" bg="teal.50">
      <Box bg="white" p={8} rounded="2xl" shadow="lg" w="md">
        <form onSubmit={handleSignIn}>
          <Stack gap={4}>
            <Heading textAlign="center" color="teal.600">
              Inventory Login
            </Heading>

            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <Button
              type="submit"
              bg="teal.700"
              color="white"
              loading={isLoading}
              disabled={isLoading}
            >
              Sign In
            </Button>

            <Text fontSize="sm" textAlign="center">
              Don’t have an account?{" "}
              <Button
                type="button"
                bg="teal.700"
                color="white"
                onClick={() => router.push("/sign-up")}
              >
                Sign up
              </Button>
            </Text>
          </Stack>
        </form>
      </Box>
    </Flex>
  );
}
