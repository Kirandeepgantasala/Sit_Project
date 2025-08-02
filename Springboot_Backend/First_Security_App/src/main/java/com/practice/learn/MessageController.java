package com.practice.learn;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MessageController {

	@GetMapping("/welcome")
	public String welcomeMessage() {
		return "Welcome to Learn with SB";
	}
	
	@GetMapping("/greet")
	public String greetMessage() {
		return "Good Morning";
	}
}
