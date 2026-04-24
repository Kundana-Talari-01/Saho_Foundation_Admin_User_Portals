package com.saho.foundation.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class StudentLoginResponse {
    private String token;
    private String sahoId;
    private String name;
    private String role;
}
