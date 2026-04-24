package com.saho.foundation.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DistrictDTO {
    private Long id;

    @NotBlank(message = "District name is required")
    private String name;

    private Long stateId;
    private String stateName;
}
