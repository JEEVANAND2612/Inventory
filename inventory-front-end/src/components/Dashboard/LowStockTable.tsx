"use client";

import {
  Box,
  Flex,
  Heading,
  HStack,
  Badge,
  Text,
  VStack,
  Button,
} from "@chakra-ui/react";
import { useRouter } from "next/navigation";

import { StockItem } from "@/redux/slices/stockSlice";

export default function LowStockTable({
  items,
}: {
  items: StockItem[];
}) {
  const router = useRouter();

  // Only show first 5 items
  const visibleItems = items.slice(0, 5);

  // Function to get status button based on quantity
  const getStatus = (quantity: number) => {
    if (quantity < 3) {
      return <Button size="sm" bg="red.500">Urgent</Button>;
    } else if (quantity < 5) {
      return <Button size="sm" bg="yellow.500">Low Stock</Button>;
    } else {
      return <Button size="sm" colorScheme="green">Sufficient</Button>;
    }
  };

  return (
    <Box bg="white" p={6} borderRadius="lg" shadow="sm">
      <HStack justify="space-between" mb={4}>
        <Heading size="md">Low Stock Alerts</Heading>
        {items.length > 5 && (
          <Text
            fontSize="sm"
            color="blue.500"
            cursor="pointer"
            onClick={() => router.push("/inventory/reports/low-stock")}
          >
            View All →
          </Text>
        )}
      </HStack>

      {items.length === 0 ? (
        <Text color="gray.500">No low stock items </Text>
      ) : (
        <VStack align="stretch" gap={2}>
          {/* Table Header */}
          <Flex fontWeight="bold" pb={2} borderBottom="1px solid #eee">
            <Box flex="2">Item Name</Box>
            <Box flex="1" textAlign="center">Quantity</Box>
            <Box flex="1" textAlign="center">Status</Box>
          </Flex>

          {/* Table Rows */}
          {visibleItems.map((item) => (
            <Flex key={item.id} align="center" py={2} borderBottom="1px solid #f0f0f0">
              <Box flex="2">{item.itemName}</Box>
              <Box flex="1" textAlign="center">
                {item.quantity}
              </Box>
              <Box flex="1" textAlign="center">
                {getStatus(item.quantity)}
              </Box>
            </Flex>
          ))}
        </VStack>
      )}
    </Box>
  );
}
