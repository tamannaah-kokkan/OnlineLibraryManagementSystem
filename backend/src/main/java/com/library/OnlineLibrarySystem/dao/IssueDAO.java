
package com.library.OnlineLibrarySystem.dao;

import java.sql.ResultSet;
import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;

import com.library.OnlineLibrarySystem.model.IssueRecord;

public class IssueDAO {

    private JdbcTemplate jdbcTemplate;

    public void setJdbcTemplate(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private RowMapper<IssueRecord> rowMapper = (ResultSet rs, int rowNum) -> {
        IssueRecord record = new IssueRecord();

        record.setIssueId(rs.getInt("issue_id"));
        record.setBookId(rs.getInt("book_id"));
        record.setMemberId(rs.getInt("member_id"));
        record.setIssueDate(rs.getDate("issue_date").toLocalDate());
        record.setDueDate(rs.getDate("due_date").toLocalDate());

        java.sql.Date returnDate = rs.getDate("return_date");

        if (returnDate != null) {
            record.setReturnDate(returnDate.toLocalDate());
        }

        record.setStatus(rs.getString("status"));

        return record;
    };

    public int issueBook(int bookId, int memberId) {

        String sql = "INSERT INTO issue_records "
                + "(book_id, member_id, issue_date, due_date, status) "
                + "VALUES (?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY), 'ISSUED')";

        return jdbcTemplate.update(sql, bookId, memberId);
    }

    public int reduceBookQuantity(int bookId) {

        String sql = "UPDATE books SET available_quantity = "
                + "available_quantity - 1 "
                + "WHERE book_id = ? AND available_quantity > 0";

        return jdbcTemplate.update(sql, bookId);
    }

    public int returnBook(int issueId) {

        String sql = "UPDATE issue_records SET "
                + "status = 'RETURNED', return_date = CURDATE() "
                + "WHERE issue_id = ? AND status = 'ISSUED'";

        return jdbcTemplate.update(sql, issueId);
    }

    public int increaseBookQuantity(int issueId) {

        String sql = "UPDATE books SET available_quantity = "
                + "available_quantity + 1 "
                + "WHERE book_id = (SELECT book_id FROM issue_records "
                + "WHERE issue_id = ?)";

        return jdbcTemplate.update(sql, issueId);
    }

    public List<IssueRecord> getOverdueBooks() {

        String sql = "SELECT * FROM issue_records "
                + "WHERE due_date < CURDATE() AND status = 'ISSUED'";

        return jdbcTemplate.query(sql, rowMapper);
    }

    public List<IssueRecord> getAllIssues() {

        String sql = "SELECT * FROM issue_records";

        return jdbcTemplate.query(sql, rowMapper);
    }
}
