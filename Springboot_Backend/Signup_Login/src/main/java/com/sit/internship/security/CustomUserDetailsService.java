package com.sit.internship.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.sit.internship.ddo.User;
import com.sit.internship.repository.UserRepository;

@Service
public class CustomUserDetailsService {

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private BCryptPasswordEncoder pwdEncoder;


	public boolean saveUser(User user) {

		String encodedPwd = pwdEncoder.encode(user.getPwd());
		user.setPwd(encodedPwd);


		User savedUser = userRepository.save(user);

		return savedUser.getId() != null;
	}




}
