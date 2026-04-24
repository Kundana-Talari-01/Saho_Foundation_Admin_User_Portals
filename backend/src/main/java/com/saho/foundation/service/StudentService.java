package com.saho.foundation.service;

import com.saho.foundation.dto.StudentDTO;
import com.saho.foundation.entity.SponsorVolunteer;
import com.saho.foundation.entity.Student;
import com.saho.foundation.entity.Village;
import com.saho.foundation.exception.ResourceNotFoundException;
import com.saho.foundation.exception.ValidationException;
import com.saho.foundation.repository.SponsorVolunteerRepository;
import com.saho.foundation.repository.StudentRepository;
import com.saho.foundation.repository.VillageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StudentService {

    private final StudentRepository studentRepository;
    private final VillageRepository villageRepository;
    private final SponsorVolunteerRepository sponsorRepository;

    public Page<StudentDTO> getAllStudents(Pageable pageable) {
        return studentRepository.findAllWithDetails(pageable).map(this::toDTO);
    }

    public Page<StudentDTO> getAllStudents(Pageable pageable, String search) {
        if (search == null || search.trim().isEmpty()) {
            return studentRepository.findAllWithDetails(pageable).map(this::toDTO);
        }
        return studentRepository.searchStudents(search.trim(), pageable).map(this::toDTO);
    }

    public List<StudentDTO> getAllStudentsForExport(String search) {
        List<Student> students;
        if (search == null || search.trim().isEmpty()) {
            students = studentRepository.findAllWithDetailsForExport();
        } else {
            students = studentRepository.searchStudentsForExport(search.trim());
        }
        return students.stream().map(this::toDTO).collect(Collectors.toList());
    }

    public List<StudentDTO> getStudentsByVillageId(Long villageId) {
        return studentRepository.findByVillageIdWithDetails(villageId).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public StudentDTO getStudentById(Long id) {
        Student student = studentRepository.findByIdWithDetails(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));
        return toDTO(student);
    }

    public StudentDTO getStudentBySahoId(String sahoId) {
        Student student = studentRepository.findBySahoId(sahoId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with SAHO ID: " + sahoId));
        return toDTO(student);
    }

    @Transactional
    public StudentDTO createStudent(StudentDTO dto) {
        validateStudent(dto, null);

        Student student = new Student();
        student.setSahoId(dto.getSahoId());
        student.setName(dto.getName());
        student.setGender(dto.getGender());
        student.setAge(dto.getAge());
        student.setDateOfBirth(dto.getDateOfBirth());
        student.setStudentClass(dto.getStudentClass());
        student.setAadhaar(dto.getAadhaar());
        student.setPhoneNumber(dto.getPhoneNumber());
        student.setOrphanStatus(dto.getOrphanStatus());
        student.setGuardianName(dto.getGuardianName());
        student.setWhoDied(dto.getWhoDied());
        student.setCaste(dto.getCaste());
        student.setPhotoUrl(dto.getPhotoUrl());

        if (dto.getVillageId() != null) {
            Village village = villageRepository.findById(dto.getVillageId())
                    .orElseThrow(() -> new ResourceNotFoundException("Village not found with id: " + dto.getVillageId()));
            student.setVillage(village);
        }

        if (dto.getSponsorId() != null) {
            SponsorVolunteer sponsor = sponsorRepository.findById(dto.getSponsorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Sponsor not found with id: " + dto.getSponsorId()));
            student.setSponsor(sponsor);
        }

        Student saved = studentRepository.save(student);
        return toDTO(saved);
    }

    @Transactional
    public StudentDTO updateStudent(Long id, StudentDTO dto) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with id: " + id));

        validateStudent(dto, id);

        student.setSahoId(dto.getSahoId());
        student.setName(dto.getName());
        student.setGender(dto.getGender());
        student.setAge(dto.getAge());
        student.setDateOfBirth(dto.getDateOfBirth());
        student.setStudentClass(dto.getStudentClass());
        student.setAadhaar(dto.getAadhaar());
        student.setPhoneNumber(dto.getPhoneNumber());
        student.setOrphanStatus(dto.getOrphanStatus());
        student.setGuardianName(dto.getGuardianName());
        student.setWhoDied(dto.getWhoDied());
        student.setCaste(dto.getCaste());
        student.setPhotoUrl(dto.getPhotoUrl());

        if (dto.getVillageId() != null) {
            Village village = villageRepository.findById(dto.getVillageId())
                    .orElseThrow(() -> new ResourceNotFoundException("Village not found with id: " + dto.getVillageId()));
            student.setVillage(village);
        }

        if (dto.getSponsorId() != null) {
            SponsorVolunteer sponsor = sponsorRepository.findById(dto.getSponsorId())
                    .orElseThrow(() -> new ResourceNotFoundException("Sponsor not found with id: " + dto.getSponsorId()));
            student.setSponsor(sponsor);
        } else {
            student.setSponsor(null);
        }

        Student updated = studentRepository.save(student);
        return toDTO(updated);
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student not found with id: " + id);
        }
        studentRepository.deleteById(id);
    }

    private void validateStudent(StudentDTO dto, Long excludeId) {
        if (dto.getSahoId() != null && studentRepository.existsBySahoId(dto.getSahoId())) {
            boolean exists = excludeId == null
                    ? true
                    : studentRepository.findBySahoId(dto.getSahoId())
                        .map(s -> !s.getId().equals(excludeId))
                        .orElse(false);
            if (exists) {
                throw new ValidationException("SAHO ID already exists: " + dto.getSahoId());
            }
        }

        if (dto.getAadhaar() != null && !dto.getAadhaar().isEmpty()) {
            boolean exists = excludeId == null
                    ? studentRepository.existsByAadhaar(dto.getAadhaar())
                    : studentRepository.findByAadhaar(dto.getAadhaar())
                        .map(s -> !s.getId().equals(excludeId))
                        .orElse(false);
            if (exists) {
                throw new ValidationException("Aadhaar already exists: " + dto.getAadhaar());
            }
        }
    }

    public StudentDTO toDTO(Student student) {
        StudentDTO dto = new StudentDTO();
        dto.setId(student.getId());
        dto.setSahoId(student.getSahoId());
        dto.setName(student.getName());
        dto.setGender(student.getGender());
        dto.setAge(student.getAge());
        dto.setDateOfBirth(student.getDateOfBirth());
        dto.setStudentClass(student.getStudentClass());
        dto.setAadhaar(student.getAadhaar());
        dto.setPhoneNumber(student.getPhoneNumber());
        dto.setOrphanStatus(student.getOrphanStatus());
        dto.setGuardianName(student.getGuardianName());
        dto.setWhoDied(student.getWhoDied());
        dto.setCaste(student.getCaste());
        dto.setPhotoUrl(student.getPhotoUrl());

        if (student.getVillage() != null) {
            dto.setVillageId(student.getVillage().getId());
            dto.setVillageName(student.getVillage().getName());
            if (student.getVillage().getMandal() != null) {
                dto.setMandalId(student.getVillage().getMandal().getId());
                dto.setMandalName(student.getVillage().getMandal().getName());
                if (student.getVillage().getMandal().getDistrict() != null) {
                    dto.setDistrictId(student.getVillage().getMandal().getDistrict().getId());
                    dto.setDistrictName(student.getVillage().getMandal().getDistrict().getName());
                    if (student.getVillage().getMandal().getDistrict().getState() != null) {
                        dto.setStateId(student.getVillage().getMandal().getDistrict().getState().getId());
                        dto.setStateName(student.getVillage().getMandal().getDistrict().getState().getName());
                    }
                }
            }
        }

        if (student.getSponsor() != null) {
            dto.setSponsorId(student.getSponsor().getId());
            dto.setSponsorName(student.getSponsor().getName());
        }

        return dto;
    }
}
