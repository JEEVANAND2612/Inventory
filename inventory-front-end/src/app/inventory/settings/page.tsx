
"use client";

import { Box,SimpleGrid } from "@chakra-ui/react";
import SettingsCard from "@/components/settings/SettingsCard";

export default function SettingsPage() {
  return (
   <Box maxW="8xl" mx="auto" p="6" >
     <SimpleGrid columns={2} gap={6} w="100%">
      <SettingsCard
        title="Organization"
        description="Manage organization details and settings."
        href="/inventory/settings/organization"
      />
      <SettingsCard
        title="IAM"
        description="Control user access and permissions."
        href="/inventory/settings/users"
      />
      <SettingsCard
        title="Categories"
        description="Organize your inventory into categories."
        href="/inventory/settings/categories"
      />
      <SettingsCard
        title="Warehouses"
        description="Manage warehouse locations."
        href="/inventory/settings/warehouses"
      />
    </SimpleGrid>
   </Box>
  );
}
