package com.saho.foundation.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "student")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(exclude = {"village", "sponsor"})
@ToString(exclude = {"village", "sponsor"})
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "saho_id", unique = true, length = 50)
    private String sahoId;

    @Column(length = 255)
    private String password;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(nullable = false, length = 10)
    private String gender;

    private Integer age;

    @Column(name = "date_of_birth")
    private LocalDate dateOfBirth;

    @Column(length = 20)
    private String studentClass;

    @Column(unique = true, length = 12)
    private String aadhaar;

    @Column(name = "phone_number", length = 15)
    private String phoneNumber;

    @Column(name = "orphan_status", nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private OrphanStatus orphanStatus;

    @Column(name = "guardian_name", length = 200)
    private String guardianName;

    @Column(name = "who_died", length = 200)
    private String whoDied;

    @Column(length = 50)
    private String caste;

    @Column(name = "photo_url", length = 500)
    private String photoUrl;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "village_id")
    private Village village;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "sponsor_id")
    private SponsorVolunteer sponsor;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public enum OrphanStatus {
        ORPHAN, SEMI_ORPHAN, NON_ORPHAN
    }
}
