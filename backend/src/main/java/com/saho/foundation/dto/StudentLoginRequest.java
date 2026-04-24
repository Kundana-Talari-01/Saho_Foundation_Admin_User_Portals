package com.saho.foundation.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class StudentLoginRequest {
    @NotBlank(message = "SAHO ID is required")
    private String sahoId;
    @NotBlank(message = "Password is required")
    private String password;
}
