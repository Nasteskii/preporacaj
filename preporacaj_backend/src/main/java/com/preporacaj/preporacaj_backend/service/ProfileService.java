package com.preporacaj.preporacaj_backend.service;

import com.preporacaj.preporacaj_backend.model.Profile;
import com.preporacaj.preporacaj_backend.model.dto.EditProfileDto;

import java.util.List;

public interface ProfileService {
    List<Profile> getAllProfiles();
    Profile getProfileById(String id);
    Profile editProfile(String profileId, EditProfileDto editProfileDto);
    Profile removeProfile(String profileId);
}
