package com.rms.backend.dtos;

import com.rms.backend.entities.enums.UserRole;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@ToString
public class RegisterDto {
	
	private String firstName;
	private String lastName;
	private String email;
	private String phone;
	private UserRole userRoles;
	private String password;

}
