package ma.fstt.profilemanager.service;

import ma.fstt.profilemanager.entity.Role;
import java.util.List;

public interface RoleService {
    Role saveRole(Role role);
    List<Role> getAllRoles();
    Role getRoleById(Long id);
    void deleteRole(Long id);
}