package com.saho.foundation.repository;

import com.saho.foundation.entity.Mandal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MandalRepository extends JpaRepository<Mandal, Long> {
    List<Mandal> findByDistrictId(Long districtId);
    List<Mandal> findByDistrictIdOrderByName(Long districtId);
}
