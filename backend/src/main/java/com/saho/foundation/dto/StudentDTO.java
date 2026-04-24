package com.saho.foundation.dto;

import com.saho.foundation.entity.Student.OrphanStatus;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StudentDTO {
    private Long id;

    @NotBlank(message = "SAHO ID is required")
    @Size(max = 50, message = "SAHO ID must be less than 50 characters")
    private String sahoId;

    @NotBlank(message = "Student name is required")
    @Size(min = 2, max = 200, message = "Name must be between 2 and 200 characters")
    private String name;

    @NotBlank(message = "Gender is required")
    private String gender;

    @Min(value = 0, message = "Age must be 0 or greater")
    @Max(value = 25, message = "Age must be 25 or less")
    private Integer age;

    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    @Size(max = 20, message = "Class must be less than 20 characters")
    private String studentClass;

    @Pattern(regexp = "^$|^\\d{12}$", message = "Aadhaar must be 12 digits")
    private String aadhaar;

    @Pattern(regexp = "^$|^\\d{10}$", message = "Phone number must be 10 digits")
    private String phoneNumber;

    @NotNull(message = "Orphan status is required")
    private OrphanStatus orphanStatus;

    @Size(max = 200, message = "Guardian name must be less than 200 characters")
    private String guardianName;

    @Size(max = 200, message = "Who died must be less than 200 characters")
    private String whoDied;

    @Size(max = 50, message = "Caste must be less than 50 characters")
    private String caste;

    @Size(max = 500, message = "Photo URL must be less than 500 characters")
    private String photoUrl;

    private Long villageId;
    private String villageName;
    private Long mandalId;
    private String mandalName;
    private Long districtId;
    private String districtName;
    private Long stateId;
    private String stateName;

    private Long sponsorId;
    private String sponsorName;
}
