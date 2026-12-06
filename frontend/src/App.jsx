
import { useEffect, useState } from "react";
import {
  LayoutDashboard, BookOpen, Users, Repeat, AlertCircle,
  Search, Plus, Trash2, Library, Menu, X
} from "lucide-react";
import Login from "./components/Login";
import "./App.css";

const API = "http://localhost:8080/api";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [page, setPage] = useState("Dashboard");
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [issues, setIssues] = useState([]);
  const [overdue, setOverdue] = useState([]);
  const [search, setSearch] = useState("");
  const [studentSearch, setStudentSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [message, setMessage] = useState("");

  const [bookForm, setBookForm] = useState({
    isbn: "", title: "", author: "", category: "",
    totalQuantity: 1, availableQuantity: 1
  });

  const [memberForm, setMemberForm] = useState({
    name: "", email: "", phone: ""
  });

  const [issueForm, setIssueForm] = useState({
    bookId: "", memberId: ""
  });

  async function request(path, options = {}) {
    const response = await fetch(API + path, {
      headers: { "Content-Type": "application/json" },
      ...options
    });

    if (!response.ok) {
      throw new Error("Request failed. Please check the server and input.");
    }

    return response.json().catch(() => null);
  }

  async function loadData() {
    try {
      const [b, m, i, o] = await Promise.all([
        request("/books"),
        request("/members"),
        request("/issues"),
        request("/issues/overdue")
      ]);

      setBooks(b || []);
      setMembers(m || []);
      setIssues(i || []);
      setOverdue(o || []);
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addBook(e) {
    e.preventDefault();
    try {
      await request("/books", {
        method: "POST",
        body: JSON.stringify(bookForm)
      });
      setMessage("Book added successfully!");
      setBookForm({
        isbn: "", title: "", author: "", category: "",
        totalQuantity: 1, availableQuantity: 1
      });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteBook(id) {
    if (!window.confirm("Delete this book?")) return;
    try {
      const result = await request("/books/" + id, { method: "DELETE" });
      setMessage(result || "Book deleted.");
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function addMember(e) {
    e.preventDefault();
    try {
      const result = await request("/members", {
        method: "POST",
        body: JSON.stringify(memberForm)
      });
      setMessage(result || "Member added successfully!");
      setMemberForm({ name: "", email: "", phone: "" });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function issueBook(e) {
    e.preventDefault();
    try {
      const result = await request("/issues", {
        method: "POST",
        body: JSON.stringify({
          bookId: Number(issueForm.bookId),
          memberId: Number(issueForm.memberId)
        })
      });
      setMessage(result || "Issue request completed.");
      setIssueForm({ bookId: "", memberId: "" });
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function returnBook(id) {
    try {
      const result = await request(`/issues/${id}/return`, {
        method: "PUT"
      });
      setMessage(result || "Return request completed.");
      loadData();
    } catch (error) {
      setMessage(error.message);
    }
  }

  const filteredBooks = books.filter(book =>
    [book.title, book.author, book.category, book.isbn]
      .some(value => String(value || "").toLowerCase().includes(search.toLowerCase()))
  );

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
    member.email.toLowerCase().includes(studentSearch.toLowerCase()) ||
    String(member.memberId).includes(studentSearch)
);
  const activeIssues = issues.filter(issue => issue.status === "ISSUED").length;

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Books", icon: BookOpen },
    { name: "Members", icon: Users },
    { name: "Issue / Return", icon: Repeat },
    { name: "Overdue", icon: AlertCircle }
  ];

  function navigate(name) {
    setPage(name);
    setSidebarOpen(false);
    setMessage("");
    setSearch("");
  }

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
}
  return (
    <div className="app">
      {sidebarOpen && <div className="overlay" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Library size={25} /></div>
          <div><h2>LibraDesk</h2><span>LIBRARY MANAGEMENT</span></div>
          <button className="close-menu" onClick={() => setSidebarOpen(false)}><X /></button>
        </div>

        <p className="nav-label">MAIN MENU</p>

        {navItems.map(item => (
          <button key={item.name}
            className={`nav-item ${page === item.name ? "active" : ""}`}
            onClick={() => navigate(item.name)}>
            <item.icon size={19} /> {item.name}
          </button>
        ))}

        
<div className="sidebar-bottom">
    <div className="admin-avatar">A</div>

    <div>
        <strong>Administrator</strong>
        <span>Library Admin</span>
    </div>

    <button
        className="logout-button"
        onClick={() => setIsLoggedIn(false)}
    >
        Logout
    </button>
</div>

      </aside>

      <main className="main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu /></button>
          <div><span className="breadcrumb">Library / </span><strong>{page}</strong></div>
          <div className="top-right"><span className="status-dot" /> System Online</div>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">LIBRARY ADMINISTRATION</p>
              <h1>{page === "Dashboard" ? "Dashboard Overview" : page}</h1>
              <p className="subtitle">Manage your library operations efficiently.</p>
            </div>
            <div className="date-label">{new Date().toLocaleDateString("en-IN", {
              day: "numeric", month: "long", year: "numeric"
            })}</div>
          </div>

          {message && (
            <div className="message">
              {message}
              <button onClick={() => setMessage("")}><X size={16}/></button>
            </div>
          )}

          {page === "Dashboard" && (
            <>
              <div className="stats-grid">
                <Stat icon={<BookOpen />} label="Total Books" value={books.reduce((sum, b) => sum + Number(b.totalQuantity || 0), 0)} color="blue"/>
                <Stat icon={<Users />} label="Registered Students" value={members.length} color="purple"/>
                <Stat icon={<Repeat />} label="Books Issued" value={activeIssues} color="orange"/>
                <Stat icon={<AlertCircle />} label="Overdue Books" value={overdue.length} color="red"/>
              </div>

              <div className="section-card">
                <div className="section-header">
                  <div><h2>Recent Book Catalogue</h2><p>Books currently registered in the library</p></div>
                  <button className="text-button" onClick={() => navigate("Books")}>View all →</button>
                </div>
                <BookTable books={books.slice(0, 5)} onDelete={deleteBook} showActions={false}/>
              </div>

              <div className="section-card">
                <div className="section-header">
                  <div><h2>Recent Transactions</h2><p>Latest book issue records</p></div>
                  <button className="text-button" onClick={() => navigate("Issue / Return")}>View all →</button>
                </div>
                <IssueTable issues={issues.slice(-5).reverse()} onReturn={returnBook}/>
              </div>
            </>
          )}

          {page === "Books" && (
            <>
              <div className="section-card">
                <div className="section-header">
                  <div><h2>Add New Book</h2><p>Enter the book details below</p></div>
                </div>
                <form className="form-grid" onSubmit={addBook}>
                  <Field label="ISBN" value={bookForm.isbn} onChange={v => setBookForm({...bookForm, isbn:v})} required/>
                  <Field label="Book Title" value={bookForm.title} onChange={v => setBookForm({...bookForm, title:v})} required/>
                  <Field label="Author" value={bookForm.author} onChange={v => setBookForm({...bookForm, author:v})} required/>
                  <Field label="Category" value={bookForm.category} onChange={v => setBookForm({...bookForm, category:v})}/>
                  <Field label="Total Quantity" type="number" value={bookForm.totalQuantity} onChange={v => setBookForm({...bookForm, totalQuantity:Number(v), availableQuantity:Number(v)})} required/>
                  <button className="primary-button" type="submit"><Plus size={17}/> Add Book</button>
                </form>
              </div>

              <div className="section-card">
                <div className="section-header">
                  <div><h2>Book Catalogue</h2><p>{books.length} book titles registered</p></div>
                  <div className="search-box"><Search size={17}/><input placeholder="Search books..." value={search} onChange={e => setSearch(e.target.value)}/></div>
                </div>
                <BookTable books={filteredBooks} onDelete={deleteBook} showActions/>
              </div>
            </>
          )}

          {page === "Members" && (
            <>
              <div className="section-card">
                <div className="section-header"><div><h2>Register Student</h2><p>Add a student as a library member</p></div></div>
                <form className="form-grid" onSubmit={addMember}>
                  <Field label="Student Name" value={memberForm.name} onChange={v => setMemberForm({...memberForm, name:v})} required/>
                  <Field label="Email Address" type="email" value={memberForm.email} onChange={v => setMemberForm({...memberForm, email:v})} required/>
                  <Field label="Phone Number" value={memberForm.phone} onChange={v => setMemberForm({...memberForm, phone:v})}/>
                  <button className="primary-button" type="submit"><Plus size={17}/> Register Student</button>
                </form>
              </div>
              <div className="section-card">
                <div className="section-header"><div><h2>Registered Students</h2><p>{members.length} library members</p></div></div>
                <div className="table-wrap">
                  <table><thead><tr><th>ID</th><th>STUDENT NAME</th><th>EMAIL</th><th>PHONE</th></tr></thead>
                    <tbody>{members.map(m => <tr key={m.memberId}><td>#{m.memberId}</td><td><strong>{m.name}</strong></td><td>{m.email}</td><td>{m.phone || "—"}</td></tr>)}
                    {members.length === 0 && <Empty colSpan="4"/>}</tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {page === "Issue / Return" && (
            <>
              <div className="section-card">
                <div className="section-header"><div><h2>Issue a Book</h2><p>Select an available book and registered student</p></div></div>
                <form className="form-grid issue-form" onSubmit={issueBook}>
                  <div className="field"><label>Select Book</label>
                    <select value={issueForm.bookId} onChange={e => setIssueForm({...issueForm, bookId:e.target.value})} required>
                      <option value="">Choose a book</option>
                      {books.filter(b => b.availableQuantity > 0).map(b => <option key={b.bookId} value={b.bookId}>{b.title} ({b.availableQuantity} available)</option>)}
                    </select>
                  </div>
                  
<div className="field">
    <label>Search and Select Student</label>

    <input
        type="text"
        placeholder="Search by name, email or student ID..."
        value={studentSearch}
        onChange={e => setStudentSearch(e.target.value)}
    />

    <select
        value={issueForm.memberId}
        onChange={e => setIssueForm({...issueForm, memberId:e.target.value})}
        required
    >
        <option value="">Choose a student</option>

        {filteredMembers.map(m => (
            <option key={m.memberId} value={m.memberId}>
                {m.name} | ID: {m.memberId} | {m.email}
            </option>
        ))}
    </select> 

    {studentSearch.trim() !== "" && (
    <p className="hint">
        {filteredMembers.length} matching students found.
    </p>
)}
</div>

                  <button className="primary-button" type="submit"><Repeat size={17}/> Issue Book</button>
                </form>
                <p className="hint">Standard borrowing period: 14 days.</p>
              </div>
              <div className="section-card">
                <div className="section-header"><div><h2>Issue Records</h2><p>Track issued and returned books</p></div></div>
                <IssueTable issues={issues} onReturn={returnBook}/>
              </div>
            </>
          )}

          {page === "Overdue" && (
            <div className="section-card">
              <div className="section-header"><div><h2>Overdue Books</h2><p>Books past their due date and not yet returned</p></div></div>
              <IssueTable issues={overdue} onReturn={returnBook}/>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Stat({icon, label, value, color}) {
  return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><div><p>{label}</p><h2>{value}</h2></div></div>;
}

function Field({label, value, onChange, type="text", required=false}) {
  return <div className="field"><label>{label}</label><input type={type} value={value} onChange={e => onChange(e.target.value)} required={required} min={type === "number" ? 1 : undefined}/></div>;
}

function Empty({colSpan}) {
  return <tr><td colSpan={colSpan} className="empty">No records found.</td></tr>;
}

function BookTable({books, onDelete, showActions}) {
  return <div className="table-wrap"><table>
    <thead><tr><th>BOOK</th><th>AUTHOR</th><th>CATEGORY</th><th>AVAILABLE</th><th>TOTAL</th>{showActions && <th>ACTION</th>}</tr></thead>
    <tbody>{books.map(b => <tr key={b.bookId}>
      <td><div className="book-name"><div className="book-cover"><BookOpen size={18}/></div><div><strong>{b.title}</strong><span>ISBN: {b.isbn}</span></div></div></td>
      <td>{b.author}</td><td><span className="category">{b.category || "General"}</span></td>
      <td><span className={`availability ${b.availableQuantity > 0 ? "available" : "unavailable"}`}>{b.availableQuantity} available</span></td>
      <td>{b.totalQuantity}</td>
      {showActions && <td><button className="delete-button" onClick={() => onDelete(b.bookId)}><Trash2 size={16}/></button></td>}
    </tr>)}{books.length === 0 && <Empty colSpan={showActions ? 6 : 5}/>}</tbody>
  </table></div>;
}

function IssueTable({issues, onReturn}) {
  return <div className="table-wrap"><table>
    <thead><tr><th>ISSUE ID</th><th>BOOK ID</th><th>MEMBER ID</th><th>ISSUE DATE</th><th>DUE DATE</th><th>STATUS</th><th>ACTION</th></tr></thead>
    <tbody>{issues.map(i => <tr key={i.issueId}>
      <td>#{i.issueId}</td><td>{i.bookId}</td><td>{i.memberId}</td>
      <td>{i.issueDate}</td><td>{i.dueDate}</td>
      <td><span className={`status ${i.status === "ISSUED" ? "issued" : "returned"}`}>{i.status}</span></td>
      <td>{i.status === "ISSUED" ? <button className="return-button" onClick={() => onReturn(i.issueId)}>Return</button> : "—"}</td>
    </tr>)}{issues.length === 0 && <Empty colSpan="7"/>}</tbody>
  </table></div>;
}

export default App;
