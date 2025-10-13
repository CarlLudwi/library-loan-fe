import { useState } from "react";
import { Container, Tabs, Tab, Box } from "@mui/material";
import BooksPage from "./pages/BooksPage";
import BorrowersPage from "./pages/BorrowersPage";
import LoansPage from "./pages/LoansPage";

export default function App() {
  const [tab, setTab] = useState(0);
  return (
    <Container sx={{ py: 4 }}>
      <Tabs value={tab} onChange={(_, v) => setTab(v)}>
        <Tab label="Books" />
        <Tab label="Borrowers" />
        <Tab label="Loans" />
      </Tabs>
      <Box sx={{ mt: 3 }}>
        {tab === 0 && <BooksPage />}
        {tab === 1 && <BorrowersPage />}
        {tab === 2 && <LoansPage />}
      </Box>
    </Container>
  );
}
