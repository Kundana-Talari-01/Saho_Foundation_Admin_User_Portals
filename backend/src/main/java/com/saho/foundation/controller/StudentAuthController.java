package com.saho.foundation.controller;

import com.saho.foundation.dto.ApiResponse;
import com.saho.foundation.dto.StudentLoginRequest;
import com.saho.foundation.dto.StudentLoginResponse;
import com.saho.foundation.entity.Student;
import com.saho.foundation.repository.StudentRepository;
import com.saho.foundation.security.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student-auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class StudentAuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final StudentRepository studentRepository;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<StudentLoginResponse>> login(@Valid @RequestBody StudentLoginRequest request) {
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getSahoId(), request.getPassword())
            );

            Student student = studentRepository.findBySahoId(request.getSahoId())
                    .orElseThrow(() -> new BadCredentialsException("Student not found"));

            if (student.getPassword() == null || student.getPassword().isEmpty()) {
                return ResponseEntity.status(401)
                        .body(ApiResponse.error("Password not set. Please contact administrator.", null));
            }

            String token = jwtUtils.generateStudentToken(request.getSahoId());

            StudentLoginResponse response = new StudentLoginResponse(
                    token,
                    student.getSahoId(),
                    student.getName(),
                    "STUDENT"
            );

            return ResponseEntity.ok(ApiResponse.success("Login successful", response));

        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401)
                    .body(ApiResponse.error("Invalid SAHO ID or password", null));
        }
    }
}
