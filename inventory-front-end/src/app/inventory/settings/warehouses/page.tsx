// "use client";

// import { Box, Button, HStack, Heading } from "@chakra-ui/react";
// import { useState } from "react";
// import WarehouseTable from "@/components/settings/WarehouseTable";
// import WarehouseDialog from "@/components/settings/WarehouseDialog";

// export default function WarehousesPage() {
//   const [dialogOpen, setDialogOpen] = useState(false);

//   return (
//     <Box p={6}>
//       {/* Header */}
//       <HStack justify="space-between" mb={6}>
//         <Heading size="md">Warehouses</Heading>

//         <Button
//           bg="teal"
//           onClick={() => setDialogOpen(true)}
//         >
//           + Add Warehouse
//         </Button>
//       </HStack>

//       {/* Table */}
//       <Box bg="white" p={4} rounded="md" shadow="sm">
//         <WarehouseTable />
//       </Box>

//       {/* Single Dialog */}
//       <WarehouseDialog
//         open={dialogOpen}
//         onClose={() => setDialogOpen(false)}
//       />
//     </Box>
//   );
// }

"use client";

import { Box, Button, HStack, Heading } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import WarehouseTable from "@/components/settings/WarehouseTable";
import WarehouseDialog from "@/components/settings/WarehouseDialog";

export default function WarehousesPage() {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Box p={6}>
      <HStack justify="space-between" mb={6}>
        <HStack gap={3}>
  <Button
    variant="ghost"
    onClick={() => router.push("/inventory/settings")}
    p={1}
  >
    <ArrowLeft size={22} />
  </Button>
  <Heading size="md">Warehouses</Heading>
</HStack>

        <Button bg="teal" onClick={() => setDialogOpen(true)}>
          + Add Warehouse
        </Button>
      </HStack>

      <Box bg="white" p={4} rounded="md" shadow="sm">
        <WarehouseTable />
      </Box>

      <WarehouseDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
      />
    </Box>
  );
}
