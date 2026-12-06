
package com.library.OnlineLibrarySystem.service;

import java.util.List;

import com.library.OnlineLibrarySystem.dao.BookDAO;
import com.library.OnlineLibrarySystem.model.Book;

public class BookService {

    private BookDAO bookDAO;

    public void setBookDAO(BookDAO bookDAO) {
        this.bookDAO = bookDAO;
    }

    public List<Book> getAllBooks() {
        return bookDAO.getAllBooks();
    }

    public Book getBookById(int id) {
        return bookDAO.getBookById(id);
    }

    public List<Book> searchBooks(String keyword) {
        return bookDAO.searchBooks(keyword);
    }

    public int addBook(Book book) {
        return bookDAO.addBook(book);
    }

    public int deleteBook(int id) {
        return bookDAO.deleteBook(id);
    }
}
