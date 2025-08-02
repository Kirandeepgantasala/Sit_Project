package com.sit.internship.service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.sit.internship.ddo.User;
import com.sit.internship.repository.UserRepository;

@Service
public class UserService implements UserDetailsService {

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private EmailService emailService;

	@Autowired
	private BCryptPasswordEncoder pwdEncoder;


	public boolean saveUser(User user) {


		String encodedPwd = pwdEncoder.encode(user.getPwd());
		user.setPwd(encodedPwd);
		user.setRole("ROLE_USER");

		User savedUser = userRepository.save(user);

		boolean success = savedUser.getId() != null;

		if(success) {

			try {
				String subject = "Welcome to SIT";

				String body = "Dear" + user.getEmail() + ",\n\n"
						+"Thank You for Registering on the SIT Portal"
						+ "You can now login using your registered email and password"
						+"Best Regards, \n Team SIT "
						;


				emailService.SendEmail(user.getEmail(), subject, body);
			}
			catch(Exception e) {
				System.err.println("Failed to send welcome email to " + user.getEmail() + ": " + e.getMessage());
			}

		}
		else {
			System.err.println("Failed to save user: " + user.getEmail() + ". Email was not sent.");
		}

		return success;
	}


	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		// TODO Auto-generated method stub

		Optional<User> userOptional = userRepository.findByEmail(email);

		if(userOptional.isPresent()) {

			User user = userOptional.get();

			List<GrantedAuthority> authorities = Collections.emptyList();

			return new org.springframework.security.core.userdetails.User(user.getEmail(), user.getPwd(),authorities );

		}
		else {
			throw new UsernameNotFoundException("User not found with email:"+ email);
		}




	}







}
