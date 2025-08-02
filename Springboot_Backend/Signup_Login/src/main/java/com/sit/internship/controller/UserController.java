package com.sit.internship.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sit.internship.ddo.User;
import com.sit.internship.repository.UserRepository;
import com.sit.internship.service.UserService;



@RestController
@RequestMapping("")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {

	@Autowired
	private UserRepository userRepo;

	@Autowired
	private UserService userService;

	@Autowired
	private AuthenticationManager authManager;


	@PostMapping("/register")
	public ResponseEntity<String> register(@RequestBody User user){
		boolean status = userService.saveUser(user);

		if(status) {
			return new ResponseEntity<>("Success",HttpStatus.CREATED);
		}

		else {

		return new ResponseEntity<>("Failed",HttpStatus.INTERNAL_SERVER_ERROR);

		}


	}

	@PostMapping("/login")
	public ResponseEntity<String> login(@RequestBody User userRequest){

		UsernamePasswordAuthenticationToken token =

				new UsernamePasswordAuthenticationToken(userRequest.getEmail(),userRequest.getPwd());

		Authentication authenticate = authManager.authenticate(token);

		boolean status = authenticate.isAuthenticated();

		if(status) {
			return new ResponseEntity<>("Welcome",HttpStatus.OK);
		}
		else {
			return new ResponseEntity<>("Failed",HttpStatus.BAD_REQUEST);
		}


	}

}
