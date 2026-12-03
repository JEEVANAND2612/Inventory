import { createListCollection } from "@chakra-ui/react";

export const roleCollection = createListCollection({
  items: [
    { label: "Admin", value: "Admin" },
    { label: "Staff", value: "Staff" },
  ],
});
