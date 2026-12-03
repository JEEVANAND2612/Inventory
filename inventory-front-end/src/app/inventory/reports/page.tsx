// app/reports/page.tsx

import { Box, VStack } from "@chakra-ui/react";
import ReportCards from "@/components/Reports/ReportCards";

export default function ReportsPage() {
  return (
    <Box maxW="8xl" mx="auto" p={6}>
      <VStack gap={6} align="stretch">
        <ReportCards />
      </VStack>
    </Box>
  );
}
