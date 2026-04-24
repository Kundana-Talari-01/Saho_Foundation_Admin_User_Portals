package com.saho.foundation.repository;

import com.saho.foundation.entity.StudentSponsorMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentSponsorMessageRepository extends JpaRepository<StudentSponsorMessage, Long> {
    List<StudentSponsorMessage> findByStudentIdOrderBySentAtDesc(Long studentId);
}
