// =================
// Part 1: Modelling
// ================

// Literal and Union Types
type BookCategory = "Fiction" | "Science" | "History" | "Technology";
type AvailabilityStatus = "available" | "borrowed" | "reserved";
type MembershipType = "student" | "faculty" | "guest";
type MemberId = number | string;

interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  category: BookCategory;
  status: AvailabilityStatus;
}

interface Member {
  id: MemberId;
  name: string;
  email: string;
  phone: string;
  membershipType: MembershipType;
}

interface Loan {
  id: number;
  bookId: number;
  memberId: MemberId;
  borrowDate: Date;
  returnDate?: Date;
  lateFee?: number; // Bonus: Late fee storage
}

// Utility Types
type PublicMemberDetails = Pick<Member, "name" | "membershipType">;
type MemberWithoutContact = Omit<Member, "phone" | "email">;
type BookUpdate = Partial<Book>;

// Bonus: Immutable Loan type once returned
type CompletedLoan = Readonly<Loan>;

// ===========================
// Part 2: Reusable Containers
// ===========================

// Generic Interface for API Responses
interface ApiResponse<T> {
  status: "ok" | "error";
  message: string;
  data: T | null;
}

// Generic Function to get the first element of any list
function getFirstItem<T>(items: T[]): T | undefined {
  return items.length > 0 ? items[0] : undefined;
}

// =====================
// Part 3: Core Features
// =====================

// In-memory data stores
const catalogue: Book[] = [];
const members: Member[] = [];
const loans: (Loan | CompletedLoan)[] = [];
let nextLoanId = 1;

// Generic function constrained to objects having an 'id' property
function findById<T extends { id: number | string }>(
  list: T[],
  id: number | string
): T | undefined {
  return list.find((item) => item.id === id);
}

function addBook(book: Book): ApiResponse<Book> {
  const existing = findById(catalogue, book.id);
  if (existing) {
    return {
      status: "error",
      message: `Book with ID ${book.id} already exists.`,
      data: null,
    };
  }
  catalogue.push(book);
  return {
    status: "ok",
    message: `Added "${book.title}" to catalogue.`,
    data: book,
  };
}

function updateBook(id: number, updates: BookUpdate): ApiResponse<Book> {
  const book = findById(catalogue, id);
  if (!book) {
    return {
      status: "error",
      message: `Book with ID ${id} not found.`,
      data: null,
    };
  }

  Object.assign(book, updates);
  return {
    status: "ok",
    message: `Updated book "${book.title}".`,
    data: book,
  };
}

function borrowBook(
  memberId: MemberId,
  bookId: number,
  borrowDate: Date = new Date()
): ApiResponse<Loan> {
  const member = findById(members, memberId);
  if (!member) {
    return {
      status: "error",
      message: `Borrow failed: Member (${memberId}) not found.`,
      data: null,
    };
  }

  const book = findById(catalogue, bookId);
  if (!book) {
    return {
      status: "error",
      message: `Borrow failed: Book (${bookId}) not found.`,
      data: null,
    };
  }

  if (book.status !== "available") {
    return {
      status: "error",
      message: `Borrow failed: "${book.title}" is currently ${book.status}.`,
      data: null,
    };
  }

  book.status = "borrowed";
  const newLoan: Loan = {
    id: nextLoanId++,
    bookId: book.id,
    memberId: member.id,
    borrowDate,
  };

  loans.push(newLoan);
  return {
    status: "ok",
    message: `${member.name} successfully borrowed "${book.title}".`,
    data: newLoan,
  };
}

function returnBook(
  bookId: number,
  returnDate: Date = new Date()
): ApiResponse<CompletedLoan> {
  const book = findById(catalogue, bookId);
  if (!book) {
    return {
      status: "error",
      message: `Return failed: Book (${bookId}) not found.`,
      data: null,
    };
  }

  // Find active loan for this book
  const loanIndex = loans.findIndex(
    (l) => l.bookId === bookId && l.returnDate === undefined
  );

  if (loanIndex === -1) {
    return {
      status: "error",
      message: `Return failed: No active loan found for "${book.title}".`,
      data: null,
    };
  }

  const activeLoan = loans[loanIndex];
  book.status = "available";

  // Bonus: Calculate late fee (10 rupees/day after 14 days)
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysKept = Math.floor(
    (returnDate.getTime() - activeLoan.borrowDate.getTime()) / msPerDay
  );
  const lateDays = Math.max(0, daysKept - 14);
  const lateFee = lateDays * 10;

  // Bonus: Freeze loan object to enforce immutability at runtime and compile-time
  const completedLoan: CompletedLoan = Object.freeze({
    ...activeLoan,
    returnDate,
    lateFee,
  });

  loans[loanIndex] = completedLoan;

  const feeMsg = lateFee > 0 ? ` Late fee incurred: ₹${lateFee}.` : " Returned on time.";
  return {
    status: "ok",
    message: `"${book.title}" returned successfully.${feeMsg}`,
    data: completedLoan,
  };
}

function getMemberCard(memberId: MemberId): ApiResponse<PublicMemberDetails> {
  const member = findById(members, memberId);
  if (!member) {
    return {
      status: "error",
      message: `Member (${memberId}) not found.`,
      data: null,
    };
  }

  const publicCard: PublicMemberDetails = {
    name: member.name,
    membershipType: member.membershipType,
  };

  return {
    status: "ok",
    message: "Member card generated.",
    data: publicCard,
  };
}

// Helper to demonstrate ApiResponse with a list of members
function getAllMembers(): ApiResponse<MemberWithoutContact[]> {
  const safeList: MemberWithoutContact[] = members.map(
    ({ id, name, membershipType }) => ({
      id,
      name,
      membershipType,
    })
  );

  return {
    status: "ok",
    message: `Retrieved ${safeList.length} members.`,
    data: safeList,
  };
}

// Helper to demonstrate ApiResponse with plain text
function getSystemStatus(): ApiResponse<string> {
  return {
    status: "ok",
    message: "System check complete.",
    data: "Library API v1.0 is online and operational.",
  };
}

// ===============
// Part 4: Reports
// ===============

function generateReports(): void {
  console.log("\n================ LIBRARY REPORTS ================");

  // 1. Number of books in each category
  const booksByCategory: Record<BookCategory, number> = {
    Fiction: 0,
    Science: 0,
    History: 0,
    Technology: 0,
  };

  // 2. Total value of books in each category
  const valueByCategory: Record<BookCategory, number> = {
    Fiction: 0,
    Science: 0,
    History: 0,
    Technology: 0,
  };

  // 4. Summary of books in each availability status
  const booksByStatus: Record<AvailabilityStatus, number> = {
    available: 0,
    borrowed: 0,
    reserved: 0,
  };

  for (const book of catalogue) {
    booksByCategory[book.category]++;
    valueByCategory[book.category] += book.price;
    booksByStatus[book.status]++;
  }

  // 3. Number of times each member has borrowed a book (keyed by MemberId as string)
  const borrowsByMember: Record<string, number> = {};
  for (const member of members) {
    borrowsByMember[`${member.name} (${member.id})`] = 0;
  }
  for (const loan of loans) {
    const member = findById(members, loan.memberId);
    const key = member ? `${member.name} (${member.id})` : String(loan.memberId);
    borrowsByMember[key] = (borrowsByMember[key] || 0) + 1;
  }

  console.log("\n1. Books per Category:");
  console.table(booksByCategory);

  console.log("2. Total Inventory Value per Category (₹):");
  console.table(valueByCategory);

  console.log("3. Borrows per Member:");
  console.table(borrowsByMember);

  console.log("4. Books by Availability Status:");
  console.table(booksByStatus);
}

// ================
// Part 5: Test It
// ===============

console.log("--- Initializing Data ---");
// Add 5 Books
console.log(addBook({ id: 101, title: "Clean Code", author: "Robert C. Martin", price: 650, category: "Technology", status: "available" }).message);
console.log(addBook({ id: 102, title: "A Brief History of Time", author: "Stephen Hawking", price: 450, category: "Science", status: "available" }).message);
console.log(addBook({ id: 103, title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 300, category: "Fiction", status: "available" }).message);
console.log(addBook({ id: 104, title: "Sapiens", author: "Yuval Noah Harari", price: 550, category: "History", status: "reserved" }).message);
console.log(addBook({ id: 105, title: "Design Patterns", author: "Erich Gamma", price: 800, category: "Technology", status: "available" }).message);

// Add 3 Members (mixing numeric and string IDs)
members.push(
  { id: 1, name: "Aarav Sharma", email: "aarav@college.edu", phone: "9876543210", membershipType: "student" },
  { id: "M-204", name: "Dr. Priya Verma", email: "p.verma@college.edu", phone: "9123456780", membershipType: "faculty" },
  { id: "G-99", name: "Rohan Das", email: "rohan@gmail.com", phone: "9988776655", membershipType: "guest" }
);

console.log("\n--- Testing Generic Wrapper & getFirstItem ---");
console.log("System Status:", getSystemStatus());
console.log("All Members (No Contact Info):", getAllMembers().data);
console.log("First Book:", getFirstItem(catalogue)?.title);
console.log("First Member:", getFirstItem(members)?.name);
console.log("First Number:", getFirstItem([10, 20, 30]));
console.log("Empty Array:", getFirstItem([]));

console.log("\n--- Testing Member Card ---");
console.log("Card for M-204:", getMemberCard("M-204"));

console.log("\n--- Testing Borrowing & Returning ---");
// 1. Successful borrow (backdated 18 days ago to test the bonus late fee)
const eighteenDaysAgo = new Date(Date.now() - 18 * 24 * 60 * 60 * 1000);
console.log("Test 1 (Valid Borrow):", borrowBook(1, 101, eighteenDaysAgo).message);

// 2. Failed borrow (Book already borrowed)
console.log("Test 2 (Already Borrowed):", borrowBook("M-204", 101).message);

// 3. Failed borrow (Unknown member)
console.log("Test 3 (Unknown Member):", borrowBook("UNKNOWN-ID", 102).message);

// 4. Return book (triggers ₹40 late fee for 4 overdue days)
const returnResponse = returnBook(101);
console.log("Test 4 (Return Book):", returnResponse.message);
console.log("Returned Loan Record:", returnResponse.data);

// Borrow again with string ID to populate report stats
console.log("Test 5 (Second Borrow):", borrowBook("M-204", 105).message);

console.log("\n--- Testing Partial Book Update ---");
console.log("Before Update:", findById(catalogue, 103));
console.log(updateBook(103, { price: 350, status: "reserved" }).message);
console.log("After Update:", findById(catalogue, 103));

// Print all 4 Reports
generateReports();
