"use client";

import { Box, HStack, Icon, Text, Skeleton } from "@chakra-ui/react";
import { IconType } from "react-icons";

export default function StatCard({
  title,
  value,
  icon,
  loading,
}: {
  title: string;
  value: string;
  icon: IconType;
  loading?: boolean;
}) {
  return (
    <Box bg="white" p={6} borderRadius="lg" shadow="sm">
      <HStack justify="space-between">
        <Icon as={icon} boxSize={8} />
      </HStack>

      {loading ? (
        <Skeleton height="32px" mt={4} />
      ) : (
        <Text fontSize="2xl" fontWeight="bold" mt={4}>
          {value}
        </Text>
      )}

      <Text color="gray.500">{title}</Text>
    </Box>
  );
}
