"use client";

import {
  Box,
  Button,
  Flex,
  Heading,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="teal.50"
      bgGradient="radial(circle at top left, blue.50, transparent 60%), radial(circle at bottom right, green.50, transparent 60%)"
      px={6}
    >
      <VStack gap={6} textAlign="center" maxW="900px">
        <Heading fontSize={{ base: "2xl", md: "4xl" }} fontWeight="bold" color="teal.600">
          Inventory Management — Made Simple
        </Heading>

        <Text fontSize="lg" color="gray.600">
          Track, manage, and optimize your inventory in real time.
        </Text>

        <Text fontSize="md" color="gray.500" maxW="700px">
          A modern inventory management system designed to help businesses
          maintain accurate stock levels, reduce shortages, and streamline
          procurement — all from a single, intuitive dashboard.
        </Text>

        <HStack gap={4} pt={4}>
          <Button
            size="lg"
            bg="teal.700"
            borderRadius="full"
            px={8}
            onClick={() => router.push("/sign-up")}
          >
            Sign up
          </Button>

          <Button
            size="lg"
            variant="outline"
            borderRadius="full"
            px={8}
            onClick={() => router.push("/sign-in")}
          >
            Sign in
          </Button>
          
        </HStack>

        
      </VStack>
    </Flex>
  );
}
