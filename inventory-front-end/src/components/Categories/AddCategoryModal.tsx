import { Button } from "@chakra-ui/react";
import CategoryDialog from "./CategoryDialog";

export default function AddCategoryModal() {
  return (
    <CategoryDialog
      trigger={<Button colorPalette="teal">+ Add Category</Button>}
    />
  );
}
