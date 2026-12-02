package ma.fstt.profilemanager.controller;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;
import java.util.stream.Collectors;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import ma.fstt.profilemanager.dto.request.ProfileRequest;
import ma.fstt.profilemanager.entity.Profile;
import ma.fstt.profilemanager.entity.User;
import ma.fstt.profilemanager.repository.UserRepository;
import ma.fstt.profilemanager.service.ProfileService;

@Component
@Path("/profiles")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ProfileResource {

    private final ProfileService profileService;
    private final UserRepository userRepository;

    public ProfileResource(
            ProfileService profileService,
            UserRepository userRepository) {
        this.profileService = profileService;
        this.userRepository = userRepository;
    }

    // Consulter les profils : ADMIN voit tout, USER voit uniquement le sien
    @GET
    public List<Map<String, Object>> getAllProfiles() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (isAdmin()) {
            return profileService.getAllProfiles()
                    .stream()
                    .map(this::toResponse)
                    .collect(Collectors.toList());
        }

        String email = authentication.getName();

        return profileService.getAllProfiles()
                .stream()
                .filter(profile ->
                    profile.getUser() != null &&
                    profile.getUser().getEmail().equals(email)
                )
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    // Consulter un profil précis
    @GET
    @Path("/{id}")
    public Response getProfileById(@PathParam("id") Long id) {

        Profile profile = profileService.getProfileById(id);

        if (profile == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }

        if (!isAdmin() && !isOwner(profile)) {
            return forbidden();
        }

        return Response.ok(toResponse(profile)).build();
    }

    // Seul ADMIN peut créer un profil manuellement
    @POST
    public Response createProfile(ProfileRequest request) {

        if (!isAdmin()) {
            return forbidden();
        }

        if (request == null || request.getUserId() == null) {
            return Response.status(Response.Status.BAD_REQUEST)
                    .entity(Map.of("message", "userId est obligatoire"))
                    .build();
        }

        User user = userRepository.findById(request.getUserId())
                .orElse(null);

        if (user == null) {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity(Map.of("message", "Utilisateur introuvable"))
                    .build();
        }

        if (user.getProfile() != null) {
            return Response.status(Response.Status.CONFLICT)
                    .entity(Map.of("message", "Cet utilisateur possède déjà un profil"))
                    .build();
        }

        Profile profile = new Profile();
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());

        user.setProfile(profile);

        Profile savedProfile = profileService.saveProfile(profile);

        return Response.status(Response.Status.CREATED)
                .entity(toResponse(savedProfile))
                .build();
    }

    // ADMIN peut modifier tous les profils, USER uniquement le sien
    @PUT
    @Path("/{id}")
    public Response updateProfile(
            @PathParam("id") Long id,
            ProfileRequest request) {

        Profile profile = profileService.getProfileById(id);

        if (profile == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }

        if (!isAdmin() && !isOwner(profile)) {
            return forbidden();
        }

        if (request == null) {
            return Response.status(Response.Status.BAD_REQUEST).build();
        }

        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());

        Profile updatedProfile = profileService.saveProfile(profile);

        return Response.ok(toResponse(updatedProfile)).build();
    }

    // Seul ADMIN peut supprimer un profil
    @DELETE
    @Path("/{id}")
    public Response deleteProfile(@PathParam("id") Long id) {

        if (!isAdmin()) {
            return forbidden();
        }

        Profile profile = profileService.getProfileById(id);

        if (profile == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }

        profileService.deleteProfile(id);

        return Response.noContent().build();
    }

    // Vérifie si l'utilisateur connecté est ADMIN
    private boolean isAdmin() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return authentication != null &&
                authentication.getAuthorities().stream()
                .anyMatch(authority ->
                    authority.getAuthority().equals("ROLE_ADMIN")
                );
    }

    // Vérifie si le profil appartient à l'utilisateur connecté
    private boolean isOwner(Profile profile) {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        return authentication != null &&
                profile.getUser() != null &&
                profile.getUser().getEmail().equals(authentication.getName());
    }

    private Response forbidden() {
        return Response.status(Response.Status.FORBIDDEN)
                .entity(Map.of("message", "Accès interdit"))
                .build();
    }

    private Map<String, Object> toResponse(Profile profile) {

        Map<String, Object> result = new LinkedHashMap<>();

        result.put("id", profile.getId());
        result.put("firstName", profile.getFirstName());
        result.put("lastName", profile.getLastName());
        result.put("phone", profile.getPhone());
        result.put("userId", profile.getUser().getId());
        result.put("userEmail", profile.getUser().getEmail());

        return result;
    }
}