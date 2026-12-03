"use client";

import { Box, Heading, Button, Text, Flex } from "@chakra-ui/react";

export default function CategoriesHeader() {
  return (
    <Box bg="white" p={6} borderRadius="lg">
      <Flex justify="space-between" align="center">
        <Heading size="md">Product Categories</Heading>
        <Button colorScheme="blue">Add Category</Button>
      </Flex>

      <Text mt={4} color="gray.600">
        Organize your products into categories for better management and reporting.
      </Text>
    </Box>
  );
}
