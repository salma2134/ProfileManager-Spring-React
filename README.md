# ProfileManager – Secure Profile Management Application

A full-stack web application developed as part of an academic project. ProfileManager provides secure user authentication, profile management, role management, and permission management.

The application combines a **Spring Boot backend** with a **React frontend**, using JWT authentication to protect resources and control access according to user roles.

**GitHub Repository:** [ProfileManager-Spring-React](https://github.com/salma2134/ProfileManager-Spring-React)

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Project Objectives](#2-project-objectives)
3. [Main Features](#3-main-features)
4. [Technologies Used](#4-technologies-used)
5. [Application Architecture](#5-application-architecture)
6. [Database Model](#6-database-model)
7. [Backend Organization](#7-backend-organization)
8. [Frontend Organization](#8-frontend-organization)
9. [Authentication and Security](#9-authentication-and-security)
10. [Installation and Configuration](#10-installation-and-configuration)
11. [Running the Application](#11-running-the-application)
12. [Main Application Endpoints](#12-main-application-endpoints)
13. [User Roles](#13-user-roles)

---

## 1. Project Overview

ProfileManager is a web-based application designed to manage users and their personal profiles through a secure and user-friendly interface.

The application separates the frontend and backend:

- The backend handles business logic, database operations, authentication, and authorization.
- The frontend provides the interface through which users interact with the application.
- The database stores users, profiles, roles, and permissions.

Communication between the frontend and backend is performed through web services.

## 2. Project Objectives

The main objectives of this project are:

- Apply object-oriented programming concepts.
- Implement a layered architecture using Spring Boot.
- Manage persistent data using JPA and Hibernate.
- Separate business logic from controllers using services and repositories.
- Implement dependency injection.
- Secure the application using Spring Security and JWT.
- Develop REST web services using Jersey.
- Integrate GraphQL for user management.
- Build a frontend using React.
- Connect the application to a MySQL database.

## 3. Main Features

### Authentication and Account Management

- User registration.
- User login.
- JWT-based authentication.
- Secure password storage using BCrypt.
- Access to protected pages and resources.

### Profile Management

- View available profiles.
- Access personal profile information.
- Manage profiles according to user permissions.
- Associate each user with their personal profile.

### User Management

- View registered users.
- Manage user accounts.
- Assign roles to users.
- Use GraphQL operations for user management.

### Role and Permission Management

- Define application roles.
- Associate permissions with roles.
- Control access according to user roles.
- Protect resources from unauthorized access.

## 4. Technologies Used

| Category | Technologies |
|---|---|
| Programming language | Java 21 |
| Backend framework | Spring Boot |
| Persistence | Spring Data JPA, Hibernate |
| Security | Spring Security, JWT |
| REST web services | Jersey |
| GraphQL | Spring GraphQL |
| Database | MySQL |
| Frontend | React |
| Frontend tooling | Vite |
| Styling | CSS |
| Build management | Maven |
| Version control | Git and GitHub |

## 5. Application Architecture

The application follows a layered architecture.

```text
                  USER
                    |
                    v
             REACT FRONTEND
                    |
                    v
              WEB SERVICES
             /            \
            v              v
       REST / Jersey     GraphQL
            |              |
            v              v
       CONTROLLERS     GRAPHQL CONTROLLER
            |
            v
          SERVICES
            |
            v
        REPOSITORIES
            |
            v
        JPA / HIBERNATE
            |
            v
         MYSQL DATABASE
```

### Architecture Layers

**Frontend Layer**

Provides the graphical interface and communicates with the backend.

**Controller Layer**

Receives HTTP requests and exposes application services through REST endpoints.

**Service Layer**

Contains the business logic and application operations.

**Repository Layer**

Handles database access using Spring Data JPA.

**Entity Layer**

Defines the application's persistent data models.

**Security Layer**

Manages authentication, JWT validation, and access control.

## 6. Database Model

The application uses a MySQL relational database named `profilemanager_db`.

The database contains four main entities and two association tables used to manage relationships between users, roles, and permissions.

### 6.1 User

Represents an application account.

**Table:** `users`

| Attribute | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, auto-increment |
| email | VARCHAR(120) | Unique email address |
| password | VARCHAR(255) | Encrypted password (BCrypt hash) |
| enabled | BIT(1) | Account status |

**Relationships:**
- One user is associated with one profile.
- A user can have multiple roles.

### 6.2 Profile

Contains the personal information associated with a user.

**Table:** `profiles`

| Attribute | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, auto-increment |
| first_name | VARCHAR(80) | First name |
| last_name | VARCHAR(80) | Last name |
| phone | VARCHAR(30) | Phone number |
| user_id | BIGINT | Unique foreign key referencing `users(id)` |

**Relationship:**
- Each profile belongs to one user.

### 6.3 Role

Represents an authorization role.

**Table:** `roles`

| Attribute | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, auto-increment |
| name | VARCHAR(50) | Unique role name |

Examples: `ROLE_ADMIN`, `ROLE_USER`.

**Relationships:**
- A role can be assigned to multiple users.
- A role can contain multiple permissions.

### 6.4 Permission

Represents an authorization permission.

**Table:** `permissions`

| Attribute | Type | Description |
|---|---|---|
| id | BIGINT | Primary key, auto-increment |
| name | VARCHAR(100) | Unique permission name |
| description | VARCHAR(255) | Permission description |

Examples: `USER_READ`, `USER_WRITE`.

**Relationship:**
- A permission can be associated with multiple roles.

### 6.5 Association Tables

The database uses two association tables to implement many-to-many relationships.

**user_roles**

Associates users with their roles.

| Attribute | Description |
|---|---|
| user_id | Foreign key referencing `users(id)` |
| role_id | Foreign key referencing `roles(id)` |

The composite primary key consists of `user_id` and `role_id`.

**role_permissions**

Associates roles with their permissions.

| Attribute | Description |
|---|---|
| role_id | Foreign key referencing `roles(id)` |
| permission_id | Foreign key referencing `permissions(id)` |

The composite primary key consists of `role_id` and `permission_id`.

### 6.6 Entity Relationships

```text
USER (1) -------- (1) PROFILE

USER (N) -------- (N) ROLE
       user_roles

ROLE (N) -------- (N) PERMISSION
       role_permissions
```

### 6.7 Database Summary

The database contains six tables:

- `users`
- `profiles`
- `roles`
- `permissions`
- `user_roles`
- `role_permissions`

The relationships are managed using JPA and Hibernate through `@OneToOne` and `@ManyToMany` mappings.

## 7. Backend Organization

The backend is located in the `profilemanager/` directory.

```text
profilemanager/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── ma/fstt/profilemanager/
│   │   │       │
│   │   │       ├── config/
│   │   │       │   ├── JerseyConfig.java
│   │   │       │   └── SecurityConfig.java
│   │   │       │
│   │   │       ├── controller/
│   │   │       │   ├── AccountResource.java
│   │   │       │   ├── AuthResource.java
│   │   │       │   ├── ProfileResource.java
│   │   │       │   └── graphql/
│   │   │       │       └── UserGraphQLController.java
│   │   │       │
│   │   │       ├── dto/
│   │   │       │   ├── request/
│   │   │       │   └── response/
│   │   │       │
│   │   │       ├── entity/
│   │   │       │   ├── User.java
│   │   │       │   ├── Profile.java
│   │   │       │   ├── Role.java
│   │   │       │   └── Permission.java
│   │   │       │
│   │   │       ├── repository/
│   │   │       │
│   │   │       ├── security/
│   │   │       │   └── jwt/
│   │   │       │
│   │   │       ├── service/
│   │   │       │   └── impl/
│   │   │       │
│   │   │       └── ProfileManagerApplication.java
│   │   │
│   │   └── resources/
│   │       ├── application.properties
│   │       └── graphql/
│   │           └── schema.graphqls
│   │
│   └── test/
│
├── .mvn/
├── mvnw
├── mvnw.cmd
└── pom.xml
```

### Backend Components

- **Entities:** represent the database tables and their relationships.
- **Repositories:** provide database operations.
- **Services:** implement the business logic.
- **Service Implementations:** contain the concrete implementations of service interfaces.
- **Controllers:** expose REST web services.
- **DTOs:** transfer data between the frontend and backend.
- **Security:** handles authentication and authorization.
- **GraphQL Controller:** exposes GraphQL operations for user management.

## 8. Frontend Organization

The frontend is located in the `frontend/` directory.

```text
frontend/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MyProfile.jsx
│   │   ├── Profiles.jsx
│   │   └── Users.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── authService.js
│   │   ├── profileService.js
│   │   └── userService.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── vite.config.js
```

### Frontend Pages

- **Login:** allows users to authenticate.
- **Register:** allows new users to create an account.
- **Dashboard:** provides access to the application.
- **My Profile:** displays the authenticated user's personal information.
- **Profiles:** provides profile management.
- **Users:** provides user management.

The services directory centralizes communication with the backend API.

## 9. Authentication and Security

Security is an important part of ProfileManager.

### JWT Authentication

The application uses JSON Web Tokens (JWT) to authenticate users.

Authentication workflow:

1. The user enters their email and password.
2. The frontend sends the authentication request.
3. The backend verifies the credentials.
4. If authentication succeeds, a JWT token is generated.
5. The frontend stores the token and sends it with subsequent protected requests.
6. The backend validates the token before granting access.

### Password Security

Passwords are hashed using BCrypt before being stored in the database.

### Authorization

The application uses role-based access control.

- ADMIN has access to administrative operations.
- USER has access to personal account and profile operations.

### Spring Security

Spring Security protects backend resources and validates authentication.

### CORS

Cross-Origin Resource Sharing (CORS) is configured to allow communication between the React frontend and the Spring Boot backend during development.

## 10. Installation and Configuration

### Prerequisites

Install the following tools:

- Java Development Kit (JDK) 21
- Node.js and npm
- MySQL Server
- Git

Maven does not need to be installed separately because the project includes Maven Wrapper.

### Step 1: Clone the repository

```bash
git clone https://github.com/salma2134/ProfileManager-Spring-React.git
cd ProfileManager-Spring-React
```

### Step 2: Create the database

Open MySQL and execute:

```sql
CREATE DATABASE profilemanager_db;
```

### Step 3: Configure environment variables

The backend uses environment variables for database credentials and the JWT secret.

On Windows PowerShell:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:JWT_SECRET="your_base64_encoded_secret"
```

Replace the example values with your own configuration.

**Security note:** Never commit real passwords, JWT secrets, or private credentials to GitHub.

The application configuration is located in:

`profilemanager/src/main/resources/application.properties`

## 11. Running the Application

The backend and frontend must be started separately.

### Start the Backend

Open a PowerShell terminal:

```powershell
cd profilemanager
.\mvnw.cmd spring-boot:run
```

The backend will be available at:

`http://localhost:8080`

### Start the Frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

### Access the Application

Open your browser and navigate to:

`http://localhost:5173`

You can then register, log in, and use the features according to your role.

## 12. Main Application Endpoints

The backend exposes REST resources through Jersey.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/profiles` | Retrieve profiles |
| GET | `/api/account/me` | Retrieve authenticated account information |

User management operations are also exposed through the GraphQL controller.

The GraphQL schema is located in:

`profilemanager/src/main/resources/graphql/schema.graphqls`

## 13. User Roles

The application defines two main roles.

| Role | Description |
|---|---|
| ADMIN | Manages users and profiles and has administrative access |
| USER | Accesses personal account and profile information |

Permissions are associated with roles to organize access rights within the application.




