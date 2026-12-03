"use client";

import { Box, Flex } from "@chakra-ui/react";
import { useEffect } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { fetchCategories } from "@/redux/slices/categorySlice";
import CategoriesTable from "@/components/Categories/CategoriesTable";
import AddCategoryModal from "@/components/Categories/AddCategoryModal";

export default function CategoriesPage() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <Box maxW="8xl" mx="auto" p={6}>
      <Flex justify="flex-end" mb={6}>
        <AddCategoryModal />
      </Flex>

      <CategoriesTable />
    </Box>
  );
}
