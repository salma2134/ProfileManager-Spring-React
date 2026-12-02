package ma.fstt.profilemanager.service;

import ma.fstt.profilemanager.entity.Profile;
import java.util.List;

public interface ProfileService {
    Profile saveProfile(Profile profile);
    List<Profile> getAllProfiles();
    Profile getProfileById(Long id);
    void deleteProfile(Long id);
}