package com.sit.internship.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.sit.internship.ddo.ForgotPasswordRequest;
import com.sit.internship.ddo.ResetPasswordRequest;
import com.sit.internship.service.ForgotPasswordResetService;

import jakarta.mail.MessagingException;
import jakarta.validation.Valid;

@RestController
public class ForgotPasswordController {
	
	@Autowired
	private ForgotPasswordResetService forgotPasswordResetService;

	@PostMapping("/forgot-password")
	public ResponseEntity<Map<String,String>> processForgotPasswordRequest(@Valid @RequestBody ForgotPasswordRequest fPwdRequest){
		Map<String,String> response = new HashMap<String,String>();
		
		try {
			forgotPasswordResetService.generatePasswordResetToken(fPwdRequest.getEmail());
			response.put("message","if an account with that email exists the password reset link will be sent");
			return ResponseEntity.ok(response);
		}
		catch(MessagingException e) {
			response.put("Error","Error sending password reset email, please try after some time");
			return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
		}
			
		
	}
	
	@GetMapping("/validate-reset-token")
	public ResponseEntity<Map<String,String>> validateResetToken(@RequestParam("token") String token){
		
		Map<String,String> response = new HashMap<>();
		
		if(token==null||token.isEmpty()) {
			response.put("error", "token cannot be empty");
			return ResponseEntity.badRequest().body(response);
		}
		
		if(forgotPasswordResetService.validatePasswordToken(token)) {
			response.put("message","Token is valid Proceed to reset Your password");
			return ResponseEntity.ok(response);
			
		}
		else {
			response.put("error", "Invalid or expired password reset token. Please request a new one");
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
		}
	}
	
	@PostMapping("/reset-password")
	public ResponseEntity<Map<String,String>> resetPassword(@Valid @RequestBody ResetPasswordRequest resetPasswordRequest){
		
		Map<String,String> response = new HashMap<>();
		
		if(!resetPasswordRequest.getNewPwd().equals(resetPasswordRequest.getConfirmPwd())) {
			response.put("error", "New Password and confirm password must match");
		}
		
		try {
			forgotPasswordResetService.resetPassword(resetPasswordRequest.getToken(), resetPasswordRequest.getNewPwd());
			response.put("message","Password has been reset successfully");
			return ResponseEntity.ok(response);
		}
		catch(IllegalArgumentException e) {
			response.put("error", e.getMessage());
			return ResponseEntity.badRequest().body(response);
		}
		catch(Exception e) {
			if(e.getMessage().contains("Invalid or Expired Password Reset Request")) {
				response.put("error", "Invalid or expired passwod reset token.Please request a new link");
			}
			else if(e.getMessage().contains("Invalid Password Reset Token")){
				response.put("error", "Invalid Password Reset Token");
			}
			else {
				response.put("error", "Failed to Reset Password");
			}
			return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
		}
		
		
	}
	
}
