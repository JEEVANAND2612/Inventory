// "use client";

// import { Box, Container } from "@chakra-ui/react";
// import OrganizationForm from "@/components/settings/OrganizationForm";

// export default function OrganizationPage() {
//   return (
//     <Box bg="gray.50" minH="100vh" pt={12}>
//       {/* pt controls how far from the top */}
//       <Container maxW="480px">
//         <Box
//           bg="teal.50"
//           p={6}
//           rounded="md"
//           shadow="md"
//         >
//           <OrganizationForm />
//         </Box>
//       </Container>
//     </Box>
//   );
// }

"use client";

import { Box, Container, Button, VStack } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import OrganizationForm from "@/components/settings/OrganizationForm";

export default function OrganizationPage() {
  const router = useRouter();

  return (
    <Box bg="gray.50" minH="100vh" pt={6}>
      <Container maxW="480px">
       <Button
  variant="ghost"
  mb={4}
  p={1}
  onClick={() => router.push("/inventory/settings")}
>
  <ArrowLeft size={22} />
</Button>
        <Box bg="teal.50" p={6} rounded="md" shadow="md">
          <OrganizationForm />
        </Box>
      </Container>
    </Box>
  );
}
