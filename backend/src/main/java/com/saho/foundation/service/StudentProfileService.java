package com.saho.foundation.service;

import com.saho.foundation.dto.*;
import com.saho.foundation.entity.SponsorVolunteer;
import com.saho.foundation.entity.Student;
import com.saho.foundation.entity.StudentSponsorMessage;
import com.saho.foundation.exception.ResourceNotFoundException;
import com.saho.foundation.repository.StudentRepository;
import com.saho.foundation.repository.StudentSponsorMessageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class StudentProfileService {

    private final StudentRepository studentRepository;
    private final StudentSponsorMessageRepository messageRepository;
    private final EmailService emailService;

    public StudentProfileDTO getProfileBySahoId(String sahoId) {
        Student student = studentRepository.findBySahoId(sahoId)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found with SAHO ID: " + sahoId));
        return toProfileDTO(student);
    }

    public SponsorBasicDTO getSponsorBySahoId(String sahoId) {
        Student student = studentRepository.findBySahoId(sahoId)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found with SAHO ID: " + sahoId));

        if (student.getSponsor() == null) {
            throw new ResourceNotFoundException("No sponsor assigned to this student");
        }

        return toSponsorDTO(student.getSponsor());
    }

    @Transactional
    public void sendMessageToSponsor(String sahoId, SendMessageRequest request) {
        Student student = studentRepository.findBySahoId(sahoId)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found with SAHO ID: " + sahoId));

        if (student.getSponsor() == null) {
            throw new ResourceNotFoundException("No sponsor assigned. Cannot send message.");
        }

        SponsorVolunteer sponsor = student.getSponsor();

        // Save message to database
        StudentSponsorMessage message = new StudentSponsorMessage();
        message.setStudent(student);
        message.setSponsor(sponsor);
        message.setSubject(request.getSubject());
        message.setMessage(request.getMessage());
        message.setStatus("SENT");
        messageRepository.save(message);

        // Send email to sponsor
        if (sponsor.getEmail() != null && !sponsor.getEmail().isEmpty()) {
            String emailBody = String.format(
                "Dear %s,\n\nYou have received a message from your sponsored student: %s (SAHO ID: %s).\n\n" +
                "Subject: %s\n\nMessage:\n%s\n\n" +
                "This is an automated message from SAHO Foundation.\n\nRegards,\nSAHO Foundation Team",
                sponsor.getName(),
                student.getName(),
                student.getSahoId(),
                request.getSubject(),
                request.getMessage()
            );
            emailService.sendEmail(sponsor.getEmail(), "SAHO Foundation: " + request.getSubject(), emailBody);
        }
    }

    private StudentProfileDTO toProfileDTO(Student student) {
        StudentProfileDTO dto = new StudentProfileDTO();
        dto.setId(student.getId());
        dto.setSahoId(student.getSahoId());
        dto.setName(student.getName());
        dto.setGender(student.getGender());
        dto.setAge(student.getAge());
        dto.setDateOfBirth(student.getDateOfBirth());
        dto.setStudentClass(student.getStudentClass());
        dto.setAadhaar(student.getAadhaar());
        dto.setPhoneNumber(student.getPhoneNumber());
        dto.setOrphanStatus(student.getOrphanStatus() != null ? student.getOrphanStatus().name() : null);
        dto.setGuardianName(student.getGuardianName());
        dto.setWhoDied(student.getWhoDied());
        dto.setCaste(student.getCaste());
        dto.setPhotoUrl(student.getPhotoUrl());

        if (student.getVillage() != null) {
            dto.setVillageName(student.getVillage().getName());
            if (student.getVillage().getMandal() != null) {
                dto.setMandalName(student.getVillage().getMandal().getName());
                if (student.getVillage().getMandal().getDistrict() != null) {
                    dto.setDistrictName(student.getVillage().getMandal().getDistrict().getName());
                    if (student.getVillage().getMandal().getDistrict().getState() != null) {
                        dto.setStateName(student.getVillage().getMandal().getDistrict().getState().getName());
                    }
                }
            }
        }

        if (student.getSponsor() != null) {
            dto.setSponsor(toSponsorDTO(student.getSponsor()));
        }

        return dto;
    }

    private SponsorBasicDTO toSponsorDTO(SponsorVolunteer sponsor) {
        SponsorBasicDTO dto = new SponsorBasicDTO();
        dto.setId(sponsor.getId());
        dto.setName(sponsor.getName());
        dto.setRole(sponsor.getRole() != null ? sponsor.getRole().name() : null);
        dto.setLocation(sponsor.getLocation());
        dto.setStatus(sponsor.getStatus() != null ? sponsor.getStatus().name() : null);
        dto.setEmail(sponsor.getEmail());
        dto.setMembersSponsored(sponsor.getMembersSponsored());
        return dto;
    }
}
