
package com.library.OnlineLibrarySystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.library.OnlineLibrarySystem.model.Member;
import com.library.OnlineLibrarySystem.service.MemberService;

@RestController
@RequestMapping("/api/members")
@CrossOrigin(origins = "http://localhost:5173")
public class MemberController {

    private final MemberService memberService;

    @Autowired
    public MemberController(MemberService memberService) {
        this.memberService = memberService;
    }

    @GetMapping
    public List<Member> getAllMembers() {
        return memberService.getAllMembers();
    }

    @PostMapping
    public String addMember(@RequestBody Member member) {
        memberService.addMember(member);
        return "Member added successfully!";
    }

    @DeleteMapping("/{id}")
    public String deleteMember(@PathVariable int id) {
        int result = memberService.deleteMember(id);

        if (result > 0) {
            return "Member deleted successfully!";
        }

        return "Member not found!";
    }
}
