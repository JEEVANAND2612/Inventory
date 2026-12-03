"use client";

import {
  HStack,
  Input,
  Box,
  Button,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  SelectPositioner,
  createListCollection,
} from "@chakra-ui/react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { setItemNameFilter, setCategoryFilter } from "@/redux/slices/stockSlice";

export default function InventoryFilters() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.category.items);

  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState<string>("all");

  const categoryCollection = createListCollection({
    items: [
      { label: "All Categories", value: "all" },
      ...categories.map((cat) => ({
        label: cat.name,
        value: String(cat.id),
      })),
    ],
  });

  const handleFilter = () => {
    dispatch(setItemNameFilter(itemName));
    dispatch(
      setCategoryFilter(category === "all" ? "all" : Number(category))
    );
  };

  return (
    <HStack gap={4} wrap="wrap" align="center" mb={4}>
      {/* Item name */}
      <Input
        placeholder="Item name"
        maxW="200px"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />

      {/* Category */}
      <Box w="200px">
        <SelectRoot
          collection={categoryCollection}
          value={[category]}
          onValueChange={(v) => setCategory(v.value[0])}
        >
          <SelectTrigger>
            <SelectValueText placeholder="All Categories" />
          </SelectTrigger>

          <SelectPositioner position="bottom-start">
            <SelectContent>
              {categoryCollection.items.map((item) => (
                <SelectItem key={item.value} item={item}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </SelectPositioner>
        </SelectRoot>
      </Box>

      {/* Filter button */}
      <Button bg="teal.800" color="white" onClick={handleFilter}>
        Filter
      </Button>
    </HStack>
  );
}
