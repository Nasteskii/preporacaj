package com.preporacaj.preporacaj_backend.model.dto;

import com.preporacaj.preporacaj_backend.model.enumeration.Role;
import lombok.Data;

@Data
public class EditProfileDto {
    private String name;

    private String surname;

    private String password;

    private Role role;
}
