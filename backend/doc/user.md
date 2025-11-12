# User API Spec

# Register User

Endpoint : POST /api/users

Request Body :

```json
{
    "username" : "Pamungkas",
    "password" : "Password",
    "name" : "Pamungkas"
}
```

Response Body (Success) :

```json
{
    "data" : {
        "username" : "Pamungkas",
        "name" : "Pamungkas"
    }
}
```

Response Body (Failed) :

```json
{
    "errors" :  "Username already registered"
}
```

# Login User

Endpoint : POST /api/users/login

Request Body :

```json
{
    "username" : "Pamungkas",
    "password" : "Password",
}
```

Response Body (Success) :

```json
{
    "data" : {
        "username" : "Pamungkas",
        "name" : "Pamungkas",
        "token" : "session_id_generated"
    }
}
```

Response Body (Failed) :

```json
{
    "errors" :  "Username or Password is wrong!"
}
```

# Get User

Endpoint : POST /api/users/current

Response Body (Success) :

Header :
- authorization: token

```json
{
    "data" : {
        "username" : "Pamungkas",
        "name" : "Pamungkas"
    }
}
```

Response Body (Failed) :

```json
{
    "errors" :  "Unauthorized"
}
```

# Update User

Endpoint : PATCH /api/users/current

Header :
- authorization: token

Request Body :

```json
{
    "password" : "Password",
    "name" : "Pamungkas"
}
```

Response Body (Success) :

```json
{
    "data" : {
        "username" : "Pamungkas",
        "name" : "Pamungkas"
    }
}
```

# Logout User

Endpoint : DELETE /api/users/current

Header :
- authorization: token

Response Body (Success) :

```json
{
    "data" : true
}
```