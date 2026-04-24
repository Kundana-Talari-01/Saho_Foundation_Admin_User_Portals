package com.saho.foundation.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SponsorBasicDTO {
    private Long id;
    private String name;
    private String role;
    private String location;
    private String status;
    private String email;
    private Integer membersSponsored;
}
