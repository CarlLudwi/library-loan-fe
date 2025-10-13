export type Book = { 
  id: number; 
  title: string; 
  isbn: string; 
  stock: number 
};

export type Borrower = {
  id: number;
  id_card_number: string;
  name: string;
  email: string;
};

export type Loan = {
  id: number;
  borrower_id: number;
  book_id: number;
  borrowed_at: string;
  due_at: string;
  returned_at?: string | null;
  status: "ACTIVE" | "RETURNED";
  is_overdue: boolean;
  is_late: boolean;
};