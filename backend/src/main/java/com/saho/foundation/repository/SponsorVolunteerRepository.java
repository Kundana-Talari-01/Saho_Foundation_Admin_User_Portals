package com.saho.foundation.repository;

import com.saho.foundation.entity.SponsorVolunteer;
import com.saho.foundation.entity.SponsorVolunteer.StatusType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SponsorVolunteerRepository extends JpaRepository<SponsorVolunteer, Long> {
    List<SponsorVolunteer> findByStatus(StatusType status);
    List<SponsorVolunteer> findByRole(SponsorVolunteer.RoleType role);

    @Query("SELECT sv FROM SponsorVolunteer sv LEFT JOIN FETCH sv.sponsoredStudents WHERE sv.id = :id")
    SponsorVolunteer findByIdWithStudents(@Param("id") Long id);
}
