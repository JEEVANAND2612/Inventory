"use client";

import NextLink from "next/link";
import { Box, Heading, Text, LinkBox, LinkOverlay } from "@chakra-ui/react";

interface Props {
  title: string;
  description: string;
  href: string;
}

export default function SettingsCard({ title, description, href }: Props) {
  return (
    <LinkBox
      as="article"
      w="100%"
      h="100%"
      p={6}
      bg="white"
      borderRadius="lg"
      boxShadow="sm"
      _hover={{ boxShadow: "md" }}
    >
      <Heading size="md" mb={2}>
        <LinkOverlay as={NextLink} href={href}>
          {title}
        </LinkOverlay>
      </Heading>

      <Text color="gray.600">{description}</Text>
    </LinkBox>
  );
}
