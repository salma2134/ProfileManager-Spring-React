package ma.fstt.profilemanager.controller.graphql;

import java.util.List;
import java.util.Map;

import org.springframework.graphql.data.method.annotation.Argument;
import org.springframework.graphql.data.method.annotation.MutationMapping;
import org.springframework.graphql.data.method.annotation.QueryMapping;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;

import ma.fstt.profilemanager.dto.response.UserResponse;
import ma.fstt.profilemanager.entity.User;
import ma.fstt.profilemanager.entity.Profile;
import ma.fstt.profilemanager.entity.Role;
import ma.fstt.profilemanager.repository.RoleRepository;
import ma.fstt.profilemanager.service.UserService;

@Controller
@PreAuthorize("hasRole('ADMIN')")
public class UserGraphQLController {

    private final UserService userService;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    public UserGraphQLController(
            UserService userService,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder) {
        this.userService = userService;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @QueryMapping
    public List<UserResponse> users() {
        return userService.getAllUsers()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    @QueryMapping
    public UserResponse user(@Argument String id) {
        User user = userService.getUserById(Long.parseLong(id));

        if (user == null) {
            return null;
        }

        return convertToResponse(user);
    }

    @MutationMapping
    public UserResponse createUser(@Argument Map<String, Object> input) {

        String email = (String) input.get("email");
        String password = (String) input.get("password");

        if (email == null || email.isBlank() ||
            password == null || password.isBlank()) {
            throw new IllegalArgumentException(
                "Email et mot de passe obligatoires"
            );
        }

        User user = new User();
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setEnabled(true);

        Role role = roleRepository.findByName("USER")
                .orElseGet(() -> {
                    Role newRole = new Role();
                    newRole.setName("USER");
                    return roleRepository.save(newRole);
                });

        user.getRoles().add(role);

        Profile profile = new Profile();
        profile.setFirstName((String) input.get("firstName"));
        profile.setLastName((String) input.get("lastName"));
        profile.setPhone((String) input.get("phone"));

        user.setProfile(profile);

        User savedUser = userService.saveUser(user);

        return convertToResponse(savedUser);
    }

    @MutationMapping
    public UserResponse updateUser(
            @Argument String id,
            @Argument Map<String, Object> input) {

        User user = userService.getUserById(Long.parseLong(id));

        if (user == null) {
            return null;
        }

        if (input.containsKey("enabled")) {
            user.setEnabled((Boolean) input.get("enabled"));
        }

        Profile profile = user.getProfile();

        if (profile == null) {
            profile = new Profile();
            user.setProfile(profile);
        }

        profile.setFirstName((String) input.get("firstName"));
        profile.setLastName((String) input.get("lastName"));
        profile.setPhone((String) input.get("phone"));

        User updatedUser = userService.saveUser(user);

        return convertToResponse(updatedUser);
    }

    @MutationMapping
    public boolean deleteUser(@Argument String id) {

        User user = userService.getUserById(Long.parseLong(id));

        if (user == null) {
            return false;
        }

        userService.deleteUser(Long.parseLong(id));
        return true;
    }

    private UserResponse convertToResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setEmail(user.getEmail());
        response.setEnabled(user.isEnabled());

        if (user.getProfile() != null) {
            response.setFirstName(user.getProfile().getFirstName());
            response.setLastName(user.getProfile().getLastName());
            response.setPhone(user.getProfile().getPhone());
        }

        return response;
    }
}