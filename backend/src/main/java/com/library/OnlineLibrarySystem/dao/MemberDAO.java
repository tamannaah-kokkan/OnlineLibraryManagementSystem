
package com.library.OnlineLibrarySystem.dao;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;

import com.library.OnlineLibrarySystem.model.Member;

public class MemberDAO {

    private JdbcTemplate jdbcTemplate;

    public void setJdbcTemplate(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private RowMapper<Member> rowMapper = (rs, rowNum) ->
        new Member() {{
            setMemberId(rs.getInt("member_id"));
            setName(rs.getString("name"));
            setEmail(rs.getString("email"));
            setPhone(rs.getString("phone"));
        }};

    public List<Member> getAllMembers() {
        String sql = "SELECT * FROM members";
        return jdbcTemplate.query(sql, rowMapper);
    }

    public int addMember(Member member) {
        String sql = "INSERT INTO members (name, email, phone) VALUES (?, ?, ?)";
        return jdbcTemplate.update(sql, member.getName(),
                member.getEmail(), member.getPhone());
    }

    public int deleteMember(int id) {
        String sql = "DELETE FROM members WHERE member_id = ?";
        return jdbcTemplate.update(sql, id);
    }
}
