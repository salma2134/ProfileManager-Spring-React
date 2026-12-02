package ma.fstt.profilemanager.config;

import jakarta.ws.rs.ApplicationPath;
import org.glassfish.jersey.server.ResourceConfig;
import org.springframework.context.annotation.Configuration;

import ma.fstt.profilemanager.controller.ProfileResource;
import ma.fstt.profilemanager.controller.AuthResource;


import ma.fstt.profilemanager.controller.AccountResource;
@Configuration
@ApplicationPath("/api")
public class JerseyConfig extends ResourceConfig {

    public JerseyConfig() {
        register(ProfileResource.class);
        register(AuthResource.class);
        register(AccountResource.class);
    }
}