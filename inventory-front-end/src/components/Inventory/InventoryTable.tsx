"use client";

import { useEffect, useMemo } from "react";
import { Box, Grid, Text, Badge } from "@chakra-ui/react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { fetchStock } from "@/redux/slices/stockSlice";

export default function InventoryGrid() {
  const dispatch = useAppDispatch();
  const { items, loading, filters } = useAppSelector((state) => state.stock);

  /* Fetch only once (or when store is empty) */
  useEffect(() => {
    if (items.length === 0) {
      dispatch(fetchStock());
    }
  }, [dispatch, items.length]);

  /* ===== Apply filters (triggered by Filter button) ===== */
  const filteredInventory = useMemo(() => {
    const nameFilter = filters.itemName.trim().toLowerCase();

    return items.filter((item) => {
      const matchesName =
        nameFilter === "" ||
        item.itemName.toLowerCase().includes(nameFilter);

      const matchesCategory =
        filters.category === "all" ||
        item.categoryId === filters.category;

      return matchesName && matchesCategory;
    });
  }, [items, filters]);

  if (loading) {
    return (
      <Box bg="white" p={6} rounded="lg" textAlign="center">
        <Text>Loading...</Text>
      </Box>
    );
  }

  if (filteredInventory.length === 0) {
    return (
      <Box bg="white" p={6} rounded="lg" textAlign="center">
        <Text color="gray.500">No inventory available</Text>
      </Box>
    );
  }

  return (
    <Box bg="white" rounded="lg" w="100%" boxShadow="sm">
      <Grid
        templateColumns="1fr 1fr 1fr"
        p={4}
        bg="gray.100"
        fontWeight="600"
        columnGap={6}
      >
        <Text>Item</Text>
        <Text textAlign="center">Qty</Text>
        <Text>Status</Text>
      </Grid>

      {filteredInventory.map((item) => {
        const status =
          item.quantity < 3
            ? "Urgent"
            : item.quantity <= 5
            ? "Low"
            : "Available";

        const bg =
          status === "Urgent"
            ? "red.600"
            : status === "Low"
            ? "yellow"
            : "green";

        return (
          <Grid
            key={item.id}
            templateColumns="1fr 1fr 1fr"
            p={4}
            columnGap={6}
            borderBottom="1px solid"
            borderColor="gray.100"
            alignItems="center"
          >
            <Text>{item.itemName}</Text>

            <Text textAlign="center" fontWeight="500">
              {item.quantity}
            </Text>

            <Badge variant="subtle" bg={bg} w="fit-content">
              {status}
            </Badge>
          </Grid>
        );
      })}
    </Box>
  );
}
