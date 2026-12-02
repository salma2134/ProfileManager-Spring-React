package ma.fstt.profilemanager.repository;

import ma.fstt.profilemanager.entity.Profile;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProfileRepository extends JpaRepository<Profile, Long> {

    Optional<Profile> findByUserId(Long userId);

    @Override
    @EntityGraph(attributePaths = "user")
    List<Profile> findAll();

    @Override
    @EntityGraph(attributePaths = "user")
    Optional<Profile> findById(Long id);
}