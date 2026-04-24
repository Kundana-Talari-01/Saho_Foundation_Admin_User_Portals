package com.saho.foundation.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "sponsor_volunteer")
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(exclude = {"sponsoredStudents"})
@ToString(exclude = {"sponsoredStudents"})
public class SponsorVolunteer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String name;

    @Column(nullable = false, length = 20)
    @Enumerated(EnumType.STRING)
    private RoleType role;

    @Column(length = 200)
    private String email;

    @Column(length = 200)
    private String location;

    @Column(name = "donated_amount", precision = 12, scale = 2)
    private BigDecimal donatedAmount = BigDecimal.ZERO;

    @Column(name = "members_sponsored")
    private Integer membersSponsored = 0;

    @Column(length = 20)
    @Enumerated(EnumType.STRING)
    private StatusType status = StatusType.ACTIVE;

    @OneToMany(mappedBy = "sponsor", fetch = FetchType.LAZY)
    private List<Student> sponsoredStudents;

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

    public enum RoleType {
        SPONSOR, VOLUNTEER
    }

    public enum StatusType {
        ACTIVE, INACTIVE
    }
}
