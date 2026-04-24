package com.saho.foundation.controller;

import com.saho.foundation.dto.ApiResponse;
import com.saho.foundation.dto.SendMessageRequest;
import com.saho.foundation.dto.SponsorBasicDTO;
import com.saho.foundation.dto.StudentProfileDTO;
import com.saho.foundation.service.StudentProfileService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class StudentProfileController {

    private final StudentProfileService studentProfileService;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<StudentProfileDTO>> getProfile() {
        String sahoId = getCurrentStudentSahoId();
        StudentProfileDTO profile = studentProfileService.getProfileBySahoId(sahoId);
        return ResponseEntity.ok(ApiResponse.success(profile));
    }

    @GetMapping("/sponsor")
    public ResponseEntity<ApiResponse<SponsorBasicDTO>> getSponsor() {
        String sahoId = getCurrentStudentSahoId();
        SponsorBasicDTO sponsor = studentProfileService.getSponsorBySahoId(sahoId);
        return ResponseEntity.ok(ApiResponse.success(sponsor));
    }

    @PostMapping("/messages/send")
    public ResponseEntity<ApiResponse<Void>> sendMessage(@Valid @RequestBody SendMessageRequest request) {
        String sahoId = getCurrentStudentSahoId();
        studentProfileService.sendMessageToSponsor(sahoId, request);
        return ResponseEntity.ok(ApiResponse.success("Message sent successfully", null));
    }

    private String getCurrentStudentSahoId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return authentication.getName(); // sahoId is stored as username in JWT
    }
}
