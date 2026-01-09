package com.pharmacy.pharmacymanagementsystem.util;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.pharmacy.pharmacymanagementsystem.modal.User;
import com.pharmacy.pharmacymanagementsystem.repository.UserRepository;
@Service
public class CommonUtil {
	@Autowired
	private static PasswordEncoder passwordEncoder;
	@Autowired
	UserRepository userRepository;
 public User saveUserDetails(String username,String password) {
	User adminObj = new User();
	adminObj.setUsername(username);
	try {
		adminObj.setPassword(passwordEncoder.encode(password));
	} catch (Exception e) {
		// TODO Auto-generated catch block
		e.printStackTrace();
	}
	adminObj.setRole("ADMIN");
	userRepository.save(adminObj);
	 return adminObj;
 }

}
