"use client";

import { Button, Dialog } from "@chakra-ui/react";
import { useState } from "react";

export default function WarehouseModal() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={(e) => setOpen(e.open)}>
      <Dialog.Trigger asChild>
        <Button bg="teal">
          + Add Warehouse
        </Button>
      </Dialog.Trigger>
    </Dialog.Root>
  );
}
