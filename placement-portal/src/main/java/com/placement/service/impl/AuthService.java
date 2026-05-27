// backend/src/main/java/com/placement/service/impl/AuthService.java
package com.placement.service.impl;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.placement.dto.request.LoginRequest;
import com.placement.dto.request.RegisterRequest;
import com.placement.dto.response.AuthResponse;
import com.placement.exception.BadRequestException;
import com.placement.model.Student;
import com.placement.model.User;
import com.placement.repository.StudentRepository;
import com.placement.repository.UserRepository;
import com.placement.security.JwtTokenProvider;

@Service
public class AuthService {
    
    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;
    
    public AuthService(AuthenticationManager authenticationManager, UserRepository userRepository, 
                        StudentRepository studentRepository, PasswordEncoder passwordEncoder,
                        JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }
    
    @Transactional
    public AuthResponse login(LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(
                loginRequest.getEmail(),
                loginRequest.getPassword()
            )
        );
        
        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);
        String refreshToken = tokenProvider.generateRefreshToken(loginRequest.getEmail());
        
        User user = userRepository.findByEmail(loginRequest.getEmail())
            .orElseThrow(() -> new BadRequestException("User not found"));
        
        return AuthResponse.builder()
            .accessToken(jwt)
            .refreshToken(refreshToken)
            .tokenType("Bearer")
            .userId(user.getId())
            .email(user.getEmail())
            .role(user.getRole())
            .build();
    }
    
    @Transactional
    public AuthResponse register(RegisterRequest registerRequest) {
        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new BadRequestException("Email is already taken");
        }
        
        User user = new User();
        user.setEmail(registerRequest.getEmail());
        user.setPassword(passwordEncoder.encode(registerRequest.getPassword()));
        user.setRole(registerRequest.getRole());
        user.setIsActive(true);
        
        User savedUser = userRepository.save(user);
        
        // Create student profile
        if (registerRequest.getRole() == User.RoleType.STUDENT) {
            Student student = new Student();
            student.setUser(savedUser);
            student.setFullName(registerRequest.getFullName());
            student.setStudentId("STU" + System.currentTimeMillis());
            student.setDepartment(registerRequest.getDepartment());
            student.setBatchYear(registerRequest.getBatchYear());
            student.setCgpa(registerRequest.getCgpa());
            student.setPhone(registerRequest.getPhone());
            studentRepository.save(student);
        }
        
        return login(new LoginRequest(registerRequest.getEmail(), registerRequest.getPassword()));
    }
}	