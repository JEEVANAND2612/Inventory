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
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useAppDispatch } from "@/redux/hooks";
import {
  addCategory,
  updateCategory,
  Category,
} from "@/redux/slices/categorySlice";

interface Props {
  trigger: React.ReactNode;
  category?: Category | null;
}

export default function CategoryDialog({ trigger, category }: Props) {
  const dispatch = useAppDispatch();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (open && category) {
      setName(category.name);
      setDescription(category.description || "");
    }
    if (open && !category) {
      setName("");
      setDescription("");
    }
  }, [open, category]);

  const handleSave = () => {
    if (!name.trim()) return;

    if (category) {
      dispatch(
        updateCategory({
          id: category.id,
          name: name.trim(),
          description: description.trim(),
        })
      );
    } else {
      dispatch(
        addCategory({
          name: name.trim(),
          description: description.trim(),
        })
      );
    }

    setOpen(false);
  };

  return (
    <DialogRoot open={open} onOpenChange={(e) => setOpen(e.open)} modal>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="md">
          <DialogHeader>
            {category ? "Edit Category" : "Add Category"}
          </DialogHeader>

          <DialogBody>
            <VStack gap={4}>
              <Input
                placeholder="Category name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <Textarea
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </VStack>
          </DialogBody>

          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button colorPalette="teal" onClick={handleSave}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
