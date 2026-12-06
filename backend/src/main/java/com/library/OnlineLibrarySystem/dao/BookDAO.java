
package com.library.OnlineLibrarySystem.dao;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;

import com.library.OnlineLibrarySystem.model.Book;

public class BookDAO {

    private JdbcTemplate jdbcTemplate;

    public void setJdbcTemplate(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private RowMapper<Book> rowMapper = (rs, rowNum) ->
        new Book(
            rs.getInt("book_id"),
            rs.getString("isbn"),
            rs.getString("title"),
            rs.getString("author"),
            rs.getString("category"),
            rs.getInt("total_quantity"),
            rs.getInt("available_quantity")
        );

    // Get all books
    public List<Book> getAllBooks() {
        String sql = "SELECT * FROM books";
        return jdbcTemplate.query(sql, rowMapper);
    }

    // Get book by ID
    public Book getBookById(int id) {
        String sql = "SELECT * FROM books WHERE book_id = ?";
        return jdbcTemplate.queryForObject(sql, rowMapper, id);
    }

    // Search books
    public List<Book> searchBooks(String keyword) {
        String sql = "SELECT * FROM books WHERE title LIKE ? OR author LIKE ? OR category LIKE ?";
        String search = "%" + keyword + "%";

        return jdbcTemplate.query(sql, rowMapper,
                search, search, search);
    }

    // Add book
    public int addBook(Book book) {
        String sql = "INSERT INTO books "
                + "(isbn, title, author, category, total_quantity, available_quantity) "
                + "VALUES (?, ?, ?, ?, ?, ?)";

        return jdbcTemplate.update(sql,
                book.getIsbn(),
                book.getTitle(),
                book.getAuthor(),
                book.getCategory(),
                book.getTotalQuantity(),
                book.getAvailableQuantity());
    }

    // Delete book
    public int deleteBook(int id) {
        String sql = "DELETE FROM books WHERE book_id = ?";
        return jdbcTemplate.update(sql, id);
    }
}
