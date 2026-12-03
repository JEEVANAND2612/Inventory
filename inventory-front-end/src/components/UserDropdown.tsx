"use client";

import { Box, Text, Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { useRef, useEffect } from "react";

type Props = {
  onClose: () => void;
};

export default function UserDropdown({ onClose }: Props) {

  const { user } = useUser();
  const router = useRouter();

  // ⭐ Proper ref type
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {

    // ⭐ Proper event type
    const handleClickOutside = (event: MouseEvent) => {

      if (
        ref.current &&
        !ref.current.contains(event.target as Node)
      ) {
        onClose();
      }

    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };

  }, [onClose]);

  if (!user) return null;

  const handleLogout = async () => {
    await fetch("http://localhost:8000/api/v1/auth/logout", {
      method: "POST",
      credentials: "include",
    });

    router.push("/sign-in");
  };

  return (
    <Box
      ref={ref}
      position="fixed"
      top="72px"
      right="24px"
      bg="white"
      shadow="lg"
      rounded="xl"
      w="260px"
      zIndex={2000}
      p={4}
    >
      <Box mb={3}>
        <Text fontWeight="bold">
          {user.name ?? "User"}
        </Text>

        <Text fontSize="sm" color="gray.500">
          {user.email}
        </Text>
      </Box>

      <Button
        variant="ghost"
        bg="red.100"
        w="100%"
        onClick={handleLogout}
      >
        Logout
      </Button>

    </Box>
  );
}