package com.sit.internship.service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.sit.internship.ddo.PasswordResetToken;
import com.sit.internship.ddo.User;
import com.sit.internship.repository.PasswordResetTokenRepository;
import com.sit.internship.repository.UserRepository;

import jakarta.mail.MessagingException;
import jakarta.transaction.Transactional;

@Service
public class ForgotPasswordResetService {

	@Autowired
	private UserRepository userRepo;

	@Autowired
	private PasswordResetTokenRepository resetTokenRepo;

	@Autowired
	private EmailService emailService;

	@Autowired
	private BCryptPasswordEncoder passwordEncoder;


	@Transactional
	public void generatePasswordResetToken(String email) throws MessagingException {

		Optional<User> userOptional = userRepo.findByEmail(email);

		if(userOptional.isPresent()) {

			User user = userOptional.get();

			try {
			resetTokenRepo.deleteByUser(user);
			resetTokenRepo.flush();
            System.out.println("Deleted existing password reset token for user: " + user.getEmail());

			}
			
			catch(Exception e) {
				System.err.println("Error Deleting old Password token for user"+user.getEmail()+":"+e.getMessage());
			}

			String tokenString = UUID.randomUUID().toString();

			LocalDateTime expiryTime = LocalDateTime.now().plusMinutes(5);

			PasswordResetToken pwdToken = new PasswordResetToken();

			pwdToken.setToken(tokenString);

			pwdToken.setExpiryDate(expiryTime);

			pwdToken.setUser(user);
			
			resetTokenRepo.save(pwdToken);

			emailService.sendPasswordResetEmail(user.getEmail(), tokenString);

			System.out.println("Generated and Sent Password Reset Token for user"+user.getEmail()+" token"+tokenString);


		}

		else {
			System.out.println("Password reset requested for non registered user");
		}
	}

	@Transactional
	public boolean validatePasswordToken(String token) {


		if(token == null || token.isEmpty())
		{
			return false;
		}

		Optional<PasswordResetToken> tokenOptional = resetTokenRepo.findByToken(token);


		if(tokenOptional.isPresent()) {
			PasswordResetToken passwordResetToken = tokenOptional.get();

			if(!passwordResetToken.isExpired()) {
				return true;
			}
			else {
				System.out.println("Token "+ token+"  is Expired.");
				return false;
			}
		}
		else {
			System.out.println("No password token exists for token value ");

			return false;
		}





	}

	@Transactional
	public void resetPassword(String tokenString,String newPassword) throws Exception {
		if(tokenString==null || tokenString.isEmpty() || newPassword==null || newPassword.isEmpty()) {
			throw new IllegalArgumentException("Token and email cannot be empty");
		}


     Optional<PasswordResetToken> tokenOptional = resetTokenRepo.findByToken(tokenString);

     if(tokenOptional.isPresent()) {
    	 PasswordResetToken pwdResetToken = tokenOptional.get();

    	 if(!pwdResetToken.isExpired()) {
    		 User user = pwdResetToken.getUser();


    		 String encodedPwd = passwordEncoder.encode(newPassword);
    		 user.setPwd(encodedPwd);

    		 userRepo.save(user);

    		resetTokenRepo.delete(pwdResetToken);

    		System.out.println("Password Reset Successfully");
    	 }
    	 else {
    		 System.out.println("Password Reset Token has Expired");
    		 throw new Exception("Invalid or Expired Password Reset Request");

    	 }
     }
     else {
    	 throw new Exception("Invalid Password Reset Token");
     }

	}
}
