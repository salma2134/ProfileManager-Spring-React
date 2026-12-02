package ma.fstt.profilemanager.controller;

import ma.fstt.profilemanager.dto.request.RegisterRequest;
import ma.fstt.profilemanager.dto.request.LoginRequest;
import ma.fstt.profilemanager.entity.User;
import ma.fstt.profilemanager.entity.Role;
import ma.fstt.profilemanager.entity.Profile;
import ma.fstt.profilemanager.repository.UserRepository;
import ma.fstt.profilemanager.repository.RoleRepository;
import ma.fstt.profilemanager.security.jwt.JwtService;

import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

import java.util.Map;

@Component
@Path("/auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class AuthResource {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResource(UserRepository userRepository,
                        RoleRepository roleRepository,
                        PasswordEncoder passwordEncoder,
                        JwtService jwtService) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @POST
    @Path("/register")
    public Response register(RegisterRequest request) {

        if (request == null || request.getEmail() == null ||
            request.getPassword() == null ||
            request.getEmail().isBlank() ||
            request.getPassword().isBlank()) {
            return Response.status(400)
                    .entity(Map.of("message", "Email et mot de passe obligatoires"))
                    .build();
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return Response.status(400)
                    .entity(Map.of("message", "Cet email existe deja"))
                    .build();
        }

        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setEnabled(true);

        Role role = roleRepository.findByName("USER")
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setName("USER");
                    return roleRepository.save(newRole);
                });

        user.getRoles().add(role);

        Profile profile = new Profile();
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setPhone(request.getPhone());

        user.setProfile(profile);
        userRepository.save(user);

        return Response.status(201)
                .entity(Map.of("message", "Compte cree avec succes"))
                .build();
    }

    @POST
    @Path("/login")
    public Response login(LoginRequest request) {

        if (request == null || request.getEmail() == null ||
            request.getPassword() == null) {
            return Response.status(400)
                    .entity(Map.of("message", "Email et mot de passe obligatoires"))
                    .build();
        }

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null ||
            !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            return Response.status(401)
                    .entity(Map.of("message", "Email ou mot de passe incorrect"))
                    .build();
        }

        if (!user.isEnabled()) {
            return Response.status(403)
                    .entity(Map.of("message", "Compte desactive"))
                    .build();
        }

        String token = jwtService.generateToken(user.getEmail());

        return Response.ok(Map.of(
                "token", token,
                "message", "Connexion reussie"
        )).build();
    }
}