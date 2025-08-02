package com.sit.internship.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;

@Service
public class EmailServiceImpl implements EmailService {


	private JavaMailSender mailSender;

	public EmailServiceImpl(JavaMailSender mailSender) {
		this.mailSender=mailSender;
	}

	@Value("${spring.mail.username}")
	private String fromEmail;

	@Override
	public void SendEmail(String to, String subject, String text) {

		SimpleMailMessage message = new SimpleMailMessage();
		message.setFrom(fromEmail);
		message.setTo(to);
		message.setSubject(subject);
		message.setText(text);

		mailSender.send(message);

	}

	@Override
	public void sendPasswordResetEmail(String toEmail, String token) throws MessagingException {
		MimeMessage message = mailSender.createMimeMessage();

		MimeMessageHelper helper = new MimeMessageHelper(message, true);

		helper.setTo(toEmail);

		helper.setFrom(fromEmail);

		helper.setSubject("Password Reset Request for your account");


		String resetLink = "http://localhost:4200" + "/reset-password?token="+token;

		String emailContent = "<p>Dear User,</p>"

				+"<p>You have requested to reset your password Click the below link to reset it.</p>"
				+"<p><a href=\"" + resetLink + "\"> Reset Your password Here></a></p>"
				+ "<p>This link will expire in 15 minutes for security reasons.</p>"
				+"<p>If you didnot request this, Please Ignore this Email</p>"
				+ "<br>"
				+"<p>Regards, Team SIT.</p>"

				;

		helper.setText(emailContent, true);

		mailSender.send(message);

		System.out.println("Password Reset sent to mail"+toEmail+" "+token);



	}

}
