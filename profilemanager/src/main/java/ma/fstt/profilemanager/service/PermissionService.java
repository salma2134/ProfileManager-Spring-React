package ma.fstt.profilemanager.service;

import ma.fstt.profilemanager.entity.Permission;
import java.util.List;

public interface PermissionService {
    Permission savePermission(Permission permission);
    List<Permission> getAllPermissions();
    Permission getPermissionById(Long id);
    void deletePermission(Long id);
}