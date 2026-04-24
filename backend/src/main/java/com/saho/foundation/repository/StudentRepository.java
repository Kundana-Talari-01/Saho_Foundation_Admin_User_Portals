package com.saho.foundation.repository;

import com.saho.foundation.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {
    Optional<Student> findBySahoId(String sahoId);
    Optional<Student> findByAadhaar(String aadhaar);
    boolean existsBySahoId(String sahoId);
    boolean existsByAadhaar(String aadhaar);

    List<Student> findByVillageId(Long villageId);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village v LEFT JOIN FETCH v.mandal d LEFT JOIN FETCH d.district LEFT JOIN FETCH s.sponsor WHERE s.village.id = :villageId")
    List<Student> findByVillageIdWithDetails(@Param("villageId") Long villageId);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village LEFT JOIN FETCH s.sponsor WHERE s.id = :id")
    Optional<Student> findByIdWithDetails(@Param("id") Long id);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village v LEFT JOIN FETCH v.mandal d LEFT JOIN FETCH d.district LEFT JOIN FETCH s.sponsor")
    Page<Student> findAllWithDetails(Pageable pageable);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village v LEFT JOIN FETCH v.mandal d LEFT JOIN FETCH d.district LEFT JOIN FETCH s.sponsor " +
           "WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.sahoId) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.guardianName) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Student> searchStudents(@Param("search") String search, Pageable pageable);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village v LEFT JOIN FETCH v.mandal d LEFT JOIN FETCH d.district LEFT JOIN FETCH s.sponsor " +
           "WHERE LOWER(s.name) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.sahoId) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(s.guardianName) LIKE LOWER(CONCAT('%', :search, '%'))")
    List<Student> searchStudentsForExport(@Param("search") String search);

    @Query("SELECT s FROM Student s LEFT JOIN FETCH s.village v LEFT JOIN FETCH v.mandal d LEFT JOIN FETCH d.district LEFT JOIN FETCH s.sponsor")
    List<Student> findAllWithDetailsForExport();
}
