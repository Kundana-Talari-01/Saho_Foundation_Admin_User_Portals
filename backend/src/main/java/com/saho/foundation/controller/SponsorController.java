package com.saho.foundation.controller;

import com.saho.foundation.dto.ApiResponse;
import com.saho.foundation.dto.SponsorVolunteerDTO;
import com.saho.foundation.entity.SponsorVolunteer;
import com.saho.foundation.service.SponsorVolunteerService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sponsors")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SponsorController {

    private final SponsorVolunteerService sponsorService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<SponsorVolunteerDTO>>> getAllSponsors(
            @RequestParam(required = false) SponsorVolunteer.StatusType status) {
        List<SponsorVolunteerDTO> sponsors;
        if (status != null) {
            sponsors = sponsorService.getSponsorsByStatus(status);
        } else {
            sponsors = sponsorService.getAllSponsors();
        }
        return ResponseEntity.ok(ApiResponse.success(sponsors));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<SponsorVolunteerDTO>> getSponsorById(@PathVariable Long id) {
        SponsorVolunteerDTO sponsor = sponsorService.getSponsorById(id);
        return ResponseEntity.ok(ApiResponse.success(sponsor));
    }

    @PostMapping
    public ResponseEntity<ApiResponse<SponsorVolunteerDTO>> createSponsor(@Valid @RequestBody SponsorVolunteerDTO dto) {
        SponsorVolunteerDTO created = sponsorService.createSponsor(dto);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Sponsor created successfully", created));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<SponsorVolunteerDTO>> updateSponsor(
            @PathVariable Long id, @Valid @RequestBody SponsorVolunteerDTO dto) {
        SponsorVolunteerDTO updated = sponsorService.updateSponsor(id, dto);
        return ResponseEntity.ok(ApiResponse.success("Sponsor updated successfully", updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteSponsor(@PathVariable Long id) {
        sponsorService.deleteSponsor(id);
        return ResponseEntity.ok(ApiResponse.success("Sponsor deleted successfully", null));
    }
}
