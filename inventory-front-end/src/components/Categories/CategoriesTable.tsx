"use client";

import {
  Box,
  Grid,
  Text,
  IconButton,
  HStack,
} from "@chakra-ui/react";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { deleteCategory } from "@/redux/slices/categorySlice";
import CategoryDialog from "./CategoryDialog";

export default function CategoriesTable() {
  const dispatch = useAppDispatch();
  const { items, loading } = useAppSelector(
    (state) => state.category
  );

  if (loading) {
    return <Text>Loading...</Text>;
  }

  if (items.length === 0) {
    return (
      <Box bg="white" p={6} borderRadius="lg" textAlign="center">
        <Text color="gray.500">No categories added yet</Text>
      </Box>
    );
  }

  return (
    <Box bg="white" borderRadius="lg" shadow="sm">
      <Grid
        templateColumns="2fr 4fr 1.5fr"
        bg="gray.100"
        px={6}
        py={4}
        fontWeight="semibold"
      >
        <Text>Category Name</Text>
        <Text>Description</Text>
        <Text textAlign="right">Actions</Text>
      </Grid>

      {items.map((category) => (
        <Grid
          key={category.id}
          templateColumns="2fr 4fr 1.5fr"
          px={6}
          py={4}
          borderBottom="1px solid"
          borderColor="gray.100"
        >
          <Text>{category.name}</Text>
          <Text>{category.description || "-"}</Text>

          <HStack justify="flex-end">
            <CategoryDialog
              category={category}
              trigger={
                <IconButton bg="teal.700" aria-label="Edit" size="sm">
                  <EditIcon />
                </IconButton>
              }
            />

            <IconButton
              aria-label="Delete"
              size="sm"
              colorPalette="red"
              onClick={() => dispatch(deleteCategory(category.id))}
            >
              <DeleteIcon />
            </IconButton>
          </HStack>
        </Grid>
      ))}
    </Box>
  );
}
