package com.saho.foundation.dto;

import com.saho.foundation.entity.SponsorVolunteer.RoleType;
import com.saho.foundation.entity.SponsorVolunteer.StatusType;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SponsorVolunteerDTO {
    private Long id;

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 200, message = "Name must be between 2 and 200 characters")
    private String name;

    @NotNull(message = "Role is required")
    private RoleType role;

    @Size(max = 200, message = "Location must be less than 200 characters")
    private String location;

    @DecimalMin(value = "0.0", message = "Donated amount must be 0 or greater")
    private BigDecimal donatedAmount = BigDecimal.ZERO;

    @Min(value = 0, message = "Members sponsored must be 0 or greater")
    private Integer membersSponsored = 0;

    private StatusType status = StatusType.ACTIVE;
}
