package com.saho.foundation.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class VillageDTO {
    private Long id;

    @NotBlank(message = "Village name is required")
    private String name;

    private Long mandalId;
    private String mandalName;
}
