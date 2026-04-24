package com.saho.foundation.security;

import com.saho.foundation.entity.Student;
import com.saho.foundation.repository.StudentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class StudentUserDetailsService implements UserDetailsService {

    private final StudentRepository studentRepository;

    @Override
    public UserDetails loadUserByUsername(String sahoId) throws UsernameNotFoundException {
        Student student = studentRepository.findBySahoId(sahoId)
                .orElseThrow(() -> new UsernameNotFoundException("Student not found with SAHO ID: " + sahoId));

        return new User(
                student.getSahoId(),
                student.getPassword() != null ? student.getPassword() : "",
                List.of(new SimpleGrantedAuthority("ROLE_STUDENT"))
        );
    }
}
