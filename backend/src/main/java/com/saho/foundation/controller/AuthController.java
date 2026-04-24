package com.saho.foundation.controller;

import com.saho.foundation.dto.ApiResponse;
import com.saho.foundation.dto.LoginRequest;
import com.saho.foundation.dto.LoginResponse;
import com.saho.foundation.security.JwtUtils;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest request) {
        log.info("Login attempt for user: {}", request.getUsername());
        try {
            Authentication authentication = authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
            );

            log.info("Authentication successful for user: {}", authentication.getName());
            SecurityContextHolder.getContext().setAuthentication(authentication);

            String token = jwtUtils.generateToken(
                    authentication.getName(),
                    authentication.getAuthorities().iterator().next().getAuthority().replace("ROLE_", "")
            );

            LoginResponse response = new LoginResponse(token, authentication.getName(),
                    authentication.getAuthorities().iterator().next().getAuthority().replace("ROLE_", ""));
            log.info("Login successful for user: {}", request.getUsername());
            return ResponseEntity.ok(ApiResponse.success("Login successful", response));
        } catch (Exception e) {
            log.error("Login failed for user: " + request.getUsername(), e);
            throw e;
        }
    }
}