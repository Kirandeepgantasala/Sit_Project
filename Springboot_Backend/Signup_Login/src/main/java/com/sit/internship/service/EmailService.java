package com.sit.internship.service;

import jakarta.mail.MessagingException;

public interface EmailService {

	void SendEmail(String to,String subject,String text);

	void sendPasswordResetEmail(String toEmail, String token) throws MessagingException;
}
