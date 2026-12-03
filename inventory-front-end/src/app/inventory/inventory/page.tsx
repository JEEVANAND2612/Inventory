"use client";

import { Box, VStack } from "@chakra-ui/react";
import { useEffect } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { fetchCategories } from "@/redux/slices/categorySlice";
import InventoryFilters from "@/components/Inventory/InventoryFilters";
import InventoryGrid from "@/components/Inventory/InventoryTable";
export default function InventoryPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCategories()); 
  }, [dispatch]);

  return (
    <Box maxW="6xl" mx="auto" p={6}>
      <VStack align="stretch" gap={6}>
        <InventoryFilters />
        <InventoryGrid />
      </VStack>
    </Box>
  );
}
