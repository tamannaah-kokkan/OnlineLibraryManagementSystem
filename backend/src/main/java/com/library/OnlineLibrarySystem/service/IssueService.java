
package com.library.OnlineLibrarySystem.service;

import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.jdbc.core.JdbcTemplate;

import com.library.OnlineLibrarySystem.dao.IssueDAO;
import com.library.OnlineLibrarySystem.model.IssueRecord;

public class IssueService {

    private IssueDAO issueDAO;
    private JdbcTemplate jdbcTemplate;

    public void setIssueDAO(IssueDAO issueDAO) {
        this.issueDAO = issueDAO;
    }

    public void setJdbcTemplate(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Transactional
    public String issueBook(int bookId, int memberId) {

        Integer bookCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM books WHERE book_id = ?",
                Integer.class, bookId);

        if (bookCount == null || bookCount == 0) {
            return "Book not found!";
        }

        Integer memberCount = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM members WHERE member_id = ?",
                Integer.class, memberId);

        if (memberCount == null || memberCount == 0) {
            return "Member not found!";
        }

        int updated = issueDAO.reduceBookQuantity(bookId);

        if (updated == 0) {
            return "Book is currently unavailable!";
        }

        issueDAO.issueBook(bookId, memberId);

        return "Book issued successfully! Due date is 14 days from today.";
    }

    @Transactional
    public String returnBook(int issueId) {

        int updated = issueDAO.returnBook(issueId);

        if (updated == 0) {
            return "Invalid issue ID or book already returned!";
        }

        issueDAO.increaseBookQuantity(issueId);

        return "Book returned successfully!";
    }

    public List<IssueRecord> getAllIssues() {
        return issueDAO.getAllIssues();
    }

    public List<IssueRecord> getOverdueBooks() {
        return issueDAO.getOverdueBooks();
    }
}
