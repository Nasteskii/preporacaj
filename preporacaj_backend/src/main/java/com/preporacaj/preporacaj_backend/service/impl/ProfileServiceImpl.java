package com.preporacaj.preporacaj_backend.service.impl;

import com.preporacaj.preporacaj_backend.model.Profile;
import com.preporacaj.preporacaj_backend.model.dto.EditProfileDto;
import com.preporacaj.preporacaj_backend.repository.ProfileRepository;
import com.preporacaj.preporacaj_backend.service.ProfileService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.NoSuchElementException;

@Service
public class ProfileServiceImpl implements ProfileService {
    private final ProfileRepository profileRepository;

    public ProfileServiceImpl(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    @Override
    public Profile getProfileById(String id) {
        return profileRepository.findById(id).orElseThrow(NoSuchElementException::new);
    }

    @Override
    public Profile editProfile(String profileId, EditProfileDto editProfileDto) {
        Profile oldProfile = profileRepository.findById(profileId).orElseThrow(NoSuchElementException::new);
        oldProfile.setName(editProfileDto.getName());
        oldProfile.setSurname(editProfileDto.getSurname());
        oldProfile.setPassword(editProfileDto.getPassword());
        oldProfile.setRole(editProfileDto.getRole());

        return profileRepository.save(oldProfile);
    }

    @Override
    public Profile removeProfile(String profileId) {
        Profile profile = profileRepository.findById(profileId).orElseThrow(NoSuchElementException::new);
        profileRepository.delete(profile);
        return profile;
    }
}
