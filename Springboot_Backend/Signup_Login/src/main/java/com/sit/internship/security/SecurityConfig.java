package com.sit.internship.security;

import java.util.Arrays;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {



    @Bean
    BCryptPasswordEncoder passwordEncoder() {

		return new BCryptPasswordEncoder(12);

	}



    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception{

    	return http
    	.cors(Customizer.withDefaults())
    	.csrf(csrf -> csrf.disable())
    	.authorizeHttpRequests( (req) -> {
    		req.requestMatchers("/register","/login","/forgot-password","/validate-reset-token","/reset-password")
    		.permitAll()
    		.anyRequest()
    		.authenticated();
    	}).build();

    	

    }


    @Bean
    public AuthenticationManager authManager(AuthenticationConfiguration config) throws Exception {

    	return config.getAuthenticationManager();
    }
    
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
    	
    	
    	UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    	CorsConfiguration config = new CorsConfiguration();
    	
    	config.setAllowedOrigins(Arrays.asList("http://localhost:4200"));
    	
    	config.setAllowedMethods(Arrays.asList("GET","POST","PUT","DELETE","OPTIONS"));
    	
    	config.setAllowedHeaders(Arrays.asList("*"));
    	
    	config.setAllowCredentials(true);
    	
    	source.registerCorsConfiguration("/**", config);
    	
    	return source;
    }







}
