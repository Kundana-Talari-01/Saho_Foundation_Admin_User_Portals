package com.saho.foundation.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentProfileDTO {
    private Long id;
    private String sahoId;
    private String name;
    private String gender;
    private Integer age;
    private LocalDate dateOfBirth;
    private String studentClass;
    private String aadhaar;
    private String phoneNumber;
    private String orphanStatus;
    private String guardianName;
    private String whoDied;
    private String caste;
    private String photoUrl;
    private String villageName;
    private String mandalName;
    private String districtName;
    private String stateName;
    private SponsorBasicDTO sponsor;
}
