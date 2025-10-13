import { useState } from "react";
import { Stack, TextField, Button } from "@mui/material";
import { useBookStore } from "../stores/useBookStore";

export default function BookForm() {
  const [form, setForm] = useState({ title: "", isbn: "", stock: 1 });
  const { addBook, isLoading } = useBookStore();

  const handleSubmit = async () => {
    await addBook(form);
    setForm({ title: "", isbn: "", stock: 1 });
  };

  return (
    <Stack direction="row" gap={2}>
      <TextField
        label="Title"
        size="small"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <TextField
        label="ISBN"
        size="small"
        value={form.isbn}
        onChange={(e) => setForm({ ...form, isbn: e.target.value })}
      />
      <TextField
        label="Stock"
        type="number"
        size="small"
        value={form.stock}
        onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
      />
      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={!form.title || !form.isbn || isLoading}
      >
        {isLoading ? "Adding..." : "Add"}
      </Button>
    </Stack>
  );
}
