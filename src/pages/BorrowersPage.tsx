import { useEffect } from "react";
import { Stack, Typography, List, ListItem, ListItemText } from "@mui/material";
import BorrowerForm from "../components/BorrowerForm";
import { useBorrowerStore } from "../stores/useBorrowerStore";

export default function BorrowersPage() {
  const { borrowers, isLoading, error, fetchBorrowers } = useBorrowerStore();

  useEffect(() => {
    fetchBorrowers();
  }, [fetchBorrowers]);

  if (isLoading) {
    return (
      <Stack gap={2}>
        <Typography variant="h5">Borrowers</Typography>
        <Typography>Loading...</Typography>
      </Stack>
    );
  }

  if (error) {
    return (
      <Stack gap={2}>
        <Typography variant="h5">Borrowers</Typography>
        <Typography color="error">{error}</Typography>
      </Stack>
    );
  }

  return (
    <Stack gap={2}>
      <Typography variant="h5">Borrowers</Typography>
      <BorrowerForm />
      <List>
        {borrowers.map((x) => (
          <ListItem key={x.id}>
            <ListItemText
              primary={`${x.name} (${x.id_card_number})`}
              secondary={x.email}
            />
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
