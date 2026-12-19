package com.preporacaj.preporacaj_backend.controller;

import com.preporacaj.preporacaj_backend.model.Profile;
import com.preporacaj.preporacaj_backend.model.dto.EditProfileDto;
import com.preporacaj.preporacaj_backend.model.response.ProfileResponse;
import com.preporacaj.preporacaj_backend.service.ProfileService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.NoSuchElementException;

@RestController
@RequestMapping("/api/profiles")
@AllArgsConstructor
public class ProfileController {
    private final ProfileService profileService;

    @PreAuthorize("hasRole('SUPERUSER')")
    @GetMapping
    public ResponseEntity<List<ProfileResponse>> getAllProfiles() {
        try {
            List<Profile> profiles = profileService.getAllProfiles();
            List<ProfileResponse> profileResponses =
                    profiles
                            .stream()
                            .map(profile -> new ProfileResponse(
                                    profile.getId(), profile.getEmail(),
                                    profile.getName(), profile.getSurname(),
                                    profile.getRole())
                            )
                            .toList();

            return new ResponseEntity<>(profileResponses, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/me")
    public ResponseEntity<ProfileResponse> getAuthenticatedProfile() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Profile currentProfile = (Profile) authentication.getPrincipal();

            ProfileResponse profileResponse = new ProfileResponse(
                    currentProfile.getId(), currentProfile.getEmail(),
                    currentProfile.getName(), currentProfile.getSurname(),
                    currentProfile.getRole()
            );

            return new ResponseEntity<>(profileResponse, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('SUPERUSER')")
    @GetMapping("/id/{profileId}")
    public ResponseEntity<ProfileResponse> getByProfileId(@PathVariable String profileId) {
        try {
            Profile profile = profileService.getProfileById(profileId);

            ProfileResponse profileResponse = new ProfileResponse(
                    profile.getId(), profile.getEmail(),
                    profile.getName(), profile.getSurname(),
                    profile.getRole()
            );

            return new ResponseEntity<>(profileResponse, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('SUPERUSER') or #profileId == authentication.principal.id")
    @PostMapping("/edit/{profileId}")
    public ResponseEntity<ProfileResponse> editProfile(@PathVariable String profileId,
                                                       @RequestBody EditProfileDto editProfileDto) {
        try {
            Profile profile = profileService.editProfile(
                    profileId,
                    editProfileDto);

            ProfileResponse profileResponse = new ProfileResponse(
                    profile.getId(), profile.getEmail(),
                    profile.getName(), profile.getSurname(),
                    profile.getRole()
            );

            return new ResponseEntity<>(profileResponse, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }

    @PreAuthorize("hasRole('SUPERUSER')")
    @DeleteMapping("/delete/{profileId}")
    public ResponseEntity<Void> deleteProfile(@PathVariable String profileId) {
        try {
            profileService.removeProfile(profileId);
            return new ResponseEntity<>(null, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(null, HttpStatus.NOT_FOUND);
        }
    }
}