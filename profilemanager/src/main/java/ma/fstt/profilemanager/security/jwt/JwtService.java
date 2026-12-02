package ma.fstt.profilemanager.security.jwt;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    // Cle secrete utilisee pour signer les tokens
    
    private final String secretKey = System.getenv("JWT_SECRET");

    public JwtService() {
        if (secretKey == null || secretKey.isBlank()) {
            throw new IllegalStateException(
                "La variable d'environnement JWT_SECRET est obligatoire."
            );
        }
    }
    // Duree de validite du token : 24 heures
    private final long expirationTime = 86400000;

    private SecretKey getSigningKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }

    // Generer un token JWT pour un utilisateur
    public String generateToken(String email) {
        return Jwts.builder()
                .subject(email)
                .issuedAt(new Date())
                .expiration(new Date(System.currentTimeMillis() + expirationTime))
                .signWith(getSigningKey())
                .compact();
    }

    // Extraire l'email depuis le token
    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    // Verifier si le token est valide
    public boolean isTokenValid(String token, String email) {
        String tokenEmail = extractEmail(token);
        return tokenEmail.equals(email) && !isTokenExpired(token);
    }

    private boolean isTokenExpired(String token) {
        return extractAllClaims(token).getExpiration().before(new Date());
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }
}