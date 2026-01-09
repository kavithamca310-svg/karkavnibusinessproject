package com.pharmacy.pharmacymanagementsystem.controller;

import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.pharmacy.pharmacymanagementsystem.config.JwtTokenUtil;
import com.pharmacy.pharmacymanagementsystem.modal.User;
import com.pharmacy.pharmacymanagementsystem.pojo.AuthRequest;
import com.pharmacy.pharmacymanagementsystem.pojo.AuthResponse;
import com.pharmacy.pharmacymanagementsystem.util.CommonUtil;
@RestController
@RequestMapping("/api/auth")
public class LoginController {
    private final AuthenticationManager authenticationManager;

    public LoginController(AuthenticationManager authenticationManager) {
        this.authenticationManager = authenticationManager;
    }
	@Autowired
    private JwtTokenUtil jwtTokenUtil;
	@Autowired
	private CommonUtil commonServ;
	@PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(authRequest.getUsername(), authRequest.getPassword())
        );

        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        String token = jwtTokenUtil.generateToken(userDetails);

        return ResponseEntity.ok(new AuthResponse(token));
    }
	 @PostMapping("/saveUser")
	    public User createUser(@RequestBody String user) throws JsonProcessingException  {
		 HashMap<String, Object> inputMap = new ObjectMapper().readValue(user,
					new TypeReference<HashMap<String, Object>>() {
					});
	        return commonServ.saveUserDetails(inputMap.get("username").toString(),inputMap.get("password").toString());
	        }
}
