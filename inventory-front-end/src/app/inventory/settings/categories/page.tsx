// "use client";

// import { Box, Flex } from "@chakra-ui/react";
// import CategoriesTable from "@/components/Categories/CategoriesTable";
// import AddCategoryModal from "@/components/Categories/AddCategoryModal";

// export default function CategoriesPage() {
//   return (
//     <Box maxW="8xl" mx="auto" p={6}>
//       <Flex justify="flex-end" mb={6}>
//         <AddCategoryModal />
//       </Flex>

//       <CategoriesTable />
//     </Box>
//   );
// }

"use client";

import { Box, Flex, Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import CategoriesTable from "@/components/Categories/CategoriesTable";
import AddCategoryModal from "@/components/Categories/AddCategoryModal";

export default function CategoriesPage() {
  const router = useRouter();

  return (
    <Box maxW="8xl" mx="auto" p={6}>
     <Flex justify="space-between" align="center" mb={6}>
  <Button
    variant="ghost"
    p={1}
    onClick={() => router.push("/inventory/settings")}
  >
    <ArrowLeft size={22} />
  </Button>

  <AddCategoryModal />
</Flex>

      <CategoriesTable />
    </Box>
  );
}
