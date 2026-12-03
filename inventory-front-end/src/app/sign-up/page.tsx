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


export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
  if (!name || !email || !password) {
    alert("Please fill in all fields");
    return;
  }

  // ✅ Allow only this email
  if (email !== "jeeva@zenteiq.com") {
    alert("Signup allowed only for authorized email");
    return;
  }

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  setIsLoading(true);

  try {
    const res = await fetch(
      "http://localhost:8000/api/v1/auth/signup",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      }
    );

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.detail || "Signup failed");
    }

    alert("Account created successfully 🎉");

    router.push("/sign-in");

  } catch (err: any) {
    alert(err.message || "Sign up failed");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <Flex minH="100vh" align="center" justify="center" bg="teal.50">
      <Box bg="white" p={8} rounded="2xl" shadow="lg" w="md">
        <Stack gap={4}>
          <Heading textAlign="center" color="teal.600">Create Account</Heading>

          <Input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            bg="teal.700"
            onClick={handleSignUp}
            loading={isLoading}
          >
            Create Account
          </Button>

          <Text textAlign="center" fontSize="sm">
            Already have an account?{" "}
            <Button
              bg="teal.700"
              onClick={() => router.push("/sign-in")}
            >
              Sign in
            </Button>
          </Text>
        </Stack>
      </Box>
    </Flex>
  );
}
