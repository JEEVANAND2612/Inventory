"use client";

import { HStack, IconButton } from "@chakra-ui/react";
import { EditIcon, DeleteIcon } from "@chakra-ui/icons";
import { useAppDispatch } from "@/redux/hooks";
import { deleteSupplier, Supplier } from "@/redux/slices/supplierSlice";
import SupplierDialog from "./SupplierDialog";

interface Props {
  supplier: Supplier;
}

export default function SupplierActions({ supplier }: Props) {
const dispatch = useAppDispatch();

  return (
    <HStack>
      {/* Edit */}
      <SupplierDialog
        supplier={supplier}
        trigger={
          <IconButton bg="teal.700" aria-label="Edit" size="sm">
            <EditIcon />
          </IconButton>
        }
      />

      {/* Delete */}
      <IconButton
        aria-label="Delete"
        size="sm"
        colorPalette="red"
        onClick={() => dispatch(deleteSupplier(supplier.id))}
      >
        <DeleteIcon />
      </IconButton>
    </HStack>
  );
}
