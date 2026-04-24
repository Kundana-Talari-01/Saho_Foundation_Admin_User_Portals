package com.saho.foundation.service;

import com.saho.foundation.dto.SponsorVolunteerDTO;
import com.saho.foundation.entity.SponsorVolunteer;
import com.saho.foundation.exception.ResourceNotFoundException;
import com.saho.foundation.repository.SponsorVolunteerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SponsorVolunteerService {

    private final SponsorVolunteerRepository sponsorRepository;

    public List<SponsorVolunteerDTO> getAllSponsors() {
        return sponsorRepository.findAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<SponsorVolunteerDTO> getSponsorsByStatus(SponsorVolunteer.StatusType status) {
        return sponsorRepository.findByStatus(status).stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public SponsorVolunteerDTO getSponsorById(Long id) {
        SponsorVolunteer sponsor = sponsorRepository.findByIdWithStudents(id);
        return toDTO(sponsor);
    }

    @Transactional
    public SponsorVolunteerDTO createSponsor(SponsorVolunteerDTO dto) {
        SponsorVolunteer sponsor = new SponsorVolunteer();
        sponsor.setName(dto.getName());
        sponsor.setRole(dto.getRole());
        sponsor.setLocation(dto.getLocation());
        sponsor.setDonatedAmount(dto.getDonatedAmount());
        sponsor.setMembersSponsored(dto.getMembersSponsored());
        sponsor.setStatus(dto.getStatus());

        SponsorVolunteer saved = sponsorRepository.save(sponsor);
        return toDTO(saved);
    }

    @Transactional
    public SponsorVolunteerDTO updateSponsor(Long id, SponsorVolunteerDTO dto) {
        SponsorVolunteer sponsor = sponsorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sponsor not found with id: " + id));

        sponsor.setName(dto.getName());
        sponsor.setRole(dto.getRole());
        sponsor.setLocation(dto.getLocation());
        sponsor.setDonatedAmount(dto.getDonatedAmount());
        sponsor.setMembersSponsored(dto.getMembersSponsored());
        sponsor.setStatus(dto.getStatus());

        SponsorVolunteer updated = sponsorRepository.save(sponsor);
        return toDTO(updated);
    }

    @Transactional
    public void deleteSponsor(Long id) {
        if (!sponsorRepository.existsById(id)) {
            throw new ResourceNotFoundException("Sponsor not found with id: " + id);
        }
        sponsorRepository.deleteById(id);
    }

    public SponsorVolunteerDTO toDTO(SponsorVolunteer sponsor) {
        SponsorVolunteerDTO dto = new SponsorVolunteerDTO();
        dto.setId(sponsor.getId());
        dto.setName(sponsor.getName());
        dto.setRole(sponsor.getRole());
        dto.setLocation(sponsor.getLocation());
        dto.setDonatedAmount(sponsor.getDonatedAmount());
        dto.setMembersSponsored(sponsor.getMembersSponsored());
        dto.setStatus(sponsor.getStatus());
        return dto;
    }
}
