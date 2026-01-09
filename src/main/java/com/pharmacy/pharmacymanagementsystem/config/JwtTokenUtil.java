package com.pharmacy.pharmacymanagementsystem.config;

import java.util.Date;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;


@Component
public class JwtTokenUtil {
	private final String secretKey = "s8N+2hNcxNpS4uFup+g+R0Tt1ZYqsyhXXx5T+xhEezQMOHiU0xD8IXfDddACk0Mbwljy0JZltpgEK2xC71w+lA==";

    public String generateToken(UserDetails userDetails) {
        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .claim("role", userDetails.getAuthorities().iterator().next().getAuthority())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000))  // 24 hours expiry
                .signWith(SignatureAlgorithm.HS512, secretKey)
                .compact();
    }
}
