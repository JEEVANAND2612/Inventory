"use client";
import {
  DialogRoot,
  DialogBackdrop,
  DialogPositioner,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
  Input,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
  SelectContent,
  SelectItem,
  createListCollection,
  VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { addStock } from "@/redux/slices/stockSlice";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function AddStockModal({ isOpen, onClose }: Props) {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((state) => state.category.items);

  const categoryCollection = createListCollection({
    items: categories.map((cat) => ({
      label: cat.name,
      value: String(cat.id),
    })),
  });

  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState<number | null>(null);

  const handleSave = () => {
    if (!itemName || !quantity || !price || categoryId === null) return;

    dispatch(
      addStock({
        itemName,
        categoryId,
        quantity: Number(quantity),
        price: Number(price),
      })
    );

    setItemName("");
    setQuantity("");
    setPrice("");
    setCategoryId(null);
    onClose();
  };

  return (
    <DialogRoot open={isOpen} onOpenChange={onClose} modal>
      <DialogBackdrop />
      <DialogPositioner>
        <DialogContent maxW="lg">
          <DialogHeader>Add Stock</DialogHeader>
          <DialogBody>
            <VStack gap={3}>
              <Input placeholder="Item Name" value={itemName} onChange={(e) => setItemName(e.target.value)} />
              <Input type="number" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
              <Input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />

              <SelectRoot collection={categoryCollection} onValueChange={(v) => setCategoryId(Number(v.value[0]))}>
                <SelectTrigger>
                  <SelectValueText placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent>
                  {categoryCollection.items.map((item) => (
                    <SelectItem key={item.value} item={item}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </SelectRoot>
            </VStack>
          </DialogBody>
          <DialogFooter>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button ml={3} bg="teal.800" color="white" onClick={handleSave}>
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </DialogPositioner>
    </DialogRoot>
  );
}
