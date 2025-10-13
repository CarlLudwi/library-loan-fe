import { useEffect } from "react";
import { Stack, Typography, List, ListItem, ListItemText } from "@mui/material";
import BookForm from "../components/BookForm";
import { useBookStore } from "../stores/useBookStore";

export default function BooksPage() {
  const { books, isLoading, error, fetchBooks } = useBookStore();

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  if (isLoading) {
    return (
      <Stack gap={2}>
        <Typography variant="h5">Books</Typography>
        <Typography>Loading...</Typography>
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack gap={2}>
        <Typography variant="h5">Books</Typography>
        <Typography color="error">{error}</Typography>
      </Stack>
    );
  }

  return (
    <Stack gap={2}>
      <Typography variant="h5">Books</Typography>
      <BookForm />
      <List>
        {books.map((b) => (
          <ListItem key={b.id}>
            <ListItemText
              primary={`${b.title} (x${b.stock})`}
              secondary={b.isbn}
            />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
