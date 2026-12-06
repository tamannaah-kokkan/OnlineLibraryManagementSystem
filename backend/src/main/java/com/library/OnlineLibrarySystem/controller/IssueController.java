
package com.library.OnlineLibrarySystem.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.library.OnlineLibrarySystem.model.IssueRecord;
import com.library.OnlineLibrarySystem.service.IssueService;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = "http://localhost:5173")
public class IssueController {

    private final IssueService issueService;

    @Autowired
    public IssueController(IssueService issueService) {
        this.issueService = issueService;
    }

    @PostMapping
    public String issueBook(@RequestBody Map<String, Integer> request) {
        int bookId = request.get("bookId");
        int memberId = request.get("memberId");

        return issueService.issueBook(bookId, memberId);
    }

    @PutMapping("/{id}/return")
    public String returnBook(@PathVariable int id) {
        return issueService.returnBook(id);
    }

    @GetMapping
    public List<IssueRecord> getAllIssues() {
        return issueService.getAllIssues();
    }

    @GetMapping("/overdue")
    public List<IssueRecord> getOverdueBooks() {
        return issueService.getOverdueBooks();
    }
}
