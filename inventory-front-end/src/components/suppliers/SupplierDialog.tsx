"use client";

import {
  DialogRoot,
  DialogTrigger,
  DialogBackdrop,
  DialogPositioner,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
  Input,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import { updateSupplier, Supplier } from "@/redux/slices/supplierSlice";

interface Props {
  trigger: React.ReactNode;
  supplier: Supplier;
}

export default function SupplierDialog({ trigger, supplier }: Props) {
const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    contactName: "",
    phone: "",
    email: "",
    items: "",
  });

  useEffect(() => {
    if (open) {
      setForm({
        name: supplier.name,
        contactName: supplier.contactName,
        phone: supplier.phone,
        email: supplier.email,
        items: supplier.items,
      });
    }
  }, [open, supplier]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = () => {
    dispatch(
      updateSupplier({
        ...supplier,
        ...form,
      })
    );
    setOpen(false);
  };

  return (
    <DialogRoot
      open={open}
      onOpenChange={(e) => setOpen(e.open)}
      modal
    >
      <DialogTrigger asChild>{trigger}</DialogTrigger>

      {/* 🔑 REQUIRED FOR CENTERED MODAL */}
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="md">
          <DialogHeader>Edit Supplier</DialogHeader>

          <DialogBody>
            <VStack gap={4}>
              <Input
                name="name"
                placeholder="Supplier Name"
                value={form.name}
                onChange={handleChange}
              />
              <Input
                name="contactName"
                placeholder="Contact Person"
                value={form.contactName}
                onChange={handleChange}
              />
              <Input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
              />
              <Input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
              />
              <Input
                name="items"
                placeholder="Items Supplied"
                value={form.items}
                onChange={handleChange}
              />
            </VStack>
          </DialogBody>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              colorPalette="teal"
              onClick={handleUpdate}
              disabled={!form.name}
            >
              Update
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
