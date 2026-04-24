package com.saho.foundation.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MandalDTO {
    private Long id;

    @NotBlank(message = "Mandal name is required")
    private String name;

    private Long districtId;
    private String districtName;
}
