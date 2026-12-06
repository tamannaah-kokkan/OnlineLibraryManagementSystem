
package com.library.OnlineLibrarySystem.service;

import java.util.List;

import com.library.OnlineLibrarySystem.dao.MemberDAO;
import com.library.OnlineLibrarySystem.model.Member;

public class MemberService {

    private MemberDAO memberDAO;

    public void setMemberDAO(MemberDAO memberDAO) {
        this.memberDAO = memberDAO;
    }

    public List<Member> getAllMembers() {
        return memberDAO.getAllMembers();
    }

    public int addMember(Member member) {
        return memberDAO.addMember(member);
    }

    public int deleteMember(int id) {
        return memberDAO.deleteMember(id);
    }
}
